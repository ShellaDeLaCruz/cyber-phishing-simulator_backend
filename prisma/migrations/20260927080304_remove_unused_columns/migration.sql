/*
  Warnings:

  - You are about to drop the column `selectedChoice` on the `ScenarioAttempt` table. All the data in the column will be lost.
  - You are about to drop the column `selectedChoiceText` on the `ScenarioAttempt` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `ScenarioAttempt` DROP COLUMN `selectedChoice`,
    DROP COLUMN `selectedChoiceText`;
