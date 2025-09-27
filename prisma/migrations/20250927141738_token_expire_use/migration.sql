/*
  Warnings:

  - Added the required column `used` to the `PasswordResetTokens` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."PasswordResetTokens" ADD COLUMN     "used" BOOLEAN NOT NULL;
