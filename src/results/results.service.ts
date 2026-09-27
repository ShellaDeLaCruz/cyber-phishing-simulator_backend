import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Status } from '@prisma/client';
import { AnalyticsService } from '../analytics/analytics.service';

@Injectable()
export class ResultsService {
  constructor(
    private prisma: PrismaService,
    private analytics: AnalyticsService,
  ) { }

  //Completed module, results row stored
  async finaliseAttempt(attemptId: number, userId: number) {
    const attempt = await this.prisma.moduleResults.findUnique({
      where: { id: attemptId },
      include: { scenarioAttempts: true },
    });

    if (!attempt) {
      throw new NotFoundException('Attempt not found');
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('You do not have access to this attempt');
    }

    if (attempt.scenarioAttempts.length === 0) {
      throw new BadRequestException(
        'This attempt has no answered scenarios yet',
      );
    }

    //Only count the learner's latest answer for each scenario
    const latestByScenario = new Map<number, (typeof attempt.scenarioAttempts)[number]>();
    for (const sa of attempt.scenarioAttempts) {
      const existing = latestByScenario.get(sa.scenarioId);
      if (!existing || sa.attemptNumber > existing.attemptNumber) {
        latestByScenario.set(sa.scenarioId, sa);
      }
    }
    const latestAttempts = Array.from(latestByScenario.values());

    //Each scenario is worth an equal share of 100, unanswered scenarios score 0
    const totalScenarios = await this.prisma.scenario.count({
      where: { moduleId: attempt.moduleId },
    });
    const scenariosCompleted = latestAttempts.length;
    const totalScore = latestAttempts.reduce((sum, sa) => sum + sa.score, 0);
    const percentageScore = totalScenarios === 0 ? 0 : Math.round(totalScore / totalScenarios);


    const finalised = await this.prisma.moduleResults.update({
      where: { id: attemptId },
      data: {
        totalScore: percentageScore,
        maxPossibleScore: 100,
        percentageScore: percentageScore,
        scenariosCompleted: scenariosCompleted,
        totalScenarios: totalScenarios,
        passed: percentageScore >= 80,
        status: Status.COMPLETED,
        completedAt: new Date(),
      },
    });

    await this.analytics.refreshForUserModule(
      finalised.userId,
      finalised.moduleId,
    );

    return finalised;
  }

  //Learner's own summary, trainer can lookup specific learners
  //can filter to one module and per scenario detail
  private async buildSummary(userId: number, moduleId?: number) {
    const moduleResults = await this.prisma.moduleResults.findMany({
      where: {
        userId,
        ...(moduleId ? { moduleId } : {}),
      },
      include: { module: { select: { id: true, title: true } } },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const scenarioResults = await this.prisma.scenarioAttempt.findMany({
      where: {
        moduleResult: {
          userId,
          ...(moduleId ? { moduleId } : {}),
        },
      },
      include: {
        scenario: { select: { id: true, title: true, moduleId: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { moduleResults, scenarioResults };
  }

  //Learner own score + summary, each scenario per module,
  //can filter to one module
  async getMySummary(userId: number, moduleId?: number) {
    return this.buildSummary(userId, moduleId);
  }

  //Look up learner by Id, check organisation
  async getLearnerSummary(
    learnerId: number,
    requestingOrgId: number,
    requestingRole: string,
    moduleId?: number,
  ) {
    const learner = await this.prisma.user.findUnique({
      where: { id: learnerId },
    });

    if (!learner) {
      throw new NotFoundException('Learner not found');
    }

    if (
      requestingRole !== 'GLOBAL_ADMIN' &&
      learner.organisationId !== requestingOrgId
    ) {
      throw new ForbiddenException('That learner is not in your organisation');
    }
    return this.buildSummary(learnerId, moduleId);
  }

  //Trainer view of all learner's results for a module.
  //Restricted to own organisation only,
  //siple aggregare stats (total attempts, average score etc)
  async getModuleResults(
    moduleId: number,
    organisationId: number,
    requestingRole: string,
  ) {
    const module = await this.prisma.module.findUnique({
      where: { id: moduleId },
    });

    if (!module) {
      throw new NotFoundException('Module not found');
    }

    const results = await this.prisma.moduleResults.findMany({
      where: {
        moduleId,
        ...(requestingRole === 'GLOBAL_ADMIN' ? {} : { organisationId }),
      },
      include: { user: { select: { id: true, username: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });

    const completions = results.length;
    const averageScorePercent =
      completions === 0
        ? 0
        : Math.round(
          results.reduce((sum, r) => sum + r.percentageScore, 0) /
          completions,
        );

    return {
      moduleId,
      completions,
      averageScorePercent,
      results,
    };
  }
}
