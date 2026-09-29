import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: {
    user: { findUnique: jest.Mock; create: jest.Mock; update: jest.Mock };
    refreshToken: { updateMany: jest.Mock };
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
      },
      refreshToken: { updateMany: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('updateUser password reset', () => {
    const trainer = { userId: 1, role: Role.TRAINER, organisationId: 10 };
    const learner = {
      id: 2,
      role: Role.LEARNER,
      organisationId: 10,
      passwordHash: 'old',
    };

    beforeEach(() => {
      prisma.user.update.mockImplementation(
        ({ data }: { data: Record<string, unknown> }) => ({
          ...learner,
          ...data,
        }),
      );
    });

    it("lets a trainer reset a learner's password in their organisation and signs the learner out", async () => {
      prisma.user.findUnique.mockResolvedValue(learner);

      await service.updateUser(2, { password: 'NewPassword1!' }, trainer);

      const [[{ data }]] = prisma.user.update.mock.calls as [
        [{ data: { passwordHash?: string } }],
      ];
      expect(data.passwordHash).toBeDefined();
      expect(data.passwordHash).not.toBe('NewPassword1!');
      expect(prisma.refreshToken.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { userId: 2, revokedAt: null } }),
      );
    });

    it("stops a trainer resetting another trainer's password", async () => {
      prisma.user.findUnique.mockResolvedValue({
        ...learner,
        role: Role.TRAINER,
      });

      await expect(
        service.updateUser(2, { password: 'NewPassword1!' }, trainer),
      ).rejects.toThrow(ForbiddenException);
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it('stops a trainer resetting a learner in another organisation', async () => {
      prisma.user.findUnique.mockResolvedValue({
        ...learner,
        organisationId: 99,
      });

      await expect(
        service.updateUser(2, { password: 'NewPassword1!' }, trainer),
      ).rejects.toThrow(ForbiddenException);
    });

    it('does not sign users out when they change their own password', async () => {
      prisma.user.findUnique.mockResolvedValue(learner);

      await service.updateUser(
        2,
        { password: 'NewPassword1!' },
        { userId: 2, role: Role.LEARNER, organisationId: 10 },
      );

      expect(prisma.refreshToken.updateMany).not.toHaveBeenCalled();
    });
  });
});
