/*
  Warnings:

  - You are about to drop the column `content` on the `Snippet` table. All the data in the column will be lost.
  - You are about to drop the `SnippetTag` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `code` to the `Snippet` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."SnippetTag" DROP CONSTRAINT "SnippetTag_snippetId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SnippetTag" DROP CONSTRAINT "SnippetTag_tagId_fkey";

-- AlterTable
ALTER TABLE "Snippet" DROP COLUMN "content",
ADD COLUMN     "code" TEXT NOT NULL,
ADD COLUMN     "complexity" TEXT,
ADD COLUMN     "topic" TEXT;

-- AlterTable
ALTER TABLE "Tag" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3);

-- DropTable
DROP TABLE "public"."SnippetTag";

-- CreateTable
CREATE TABLE "SnippetView" (
    "id" TEXT NOT NULL,
    "snippetId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SnippetView_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_SnippetToTag" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_SnippetToTag_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_SnippetToTag_B_index" ON "_SnippetToTag"("B");

-- AddForeignKey
ALTER TABLE "SnippetView" ADD CONSTRAINT "SnippetView_snippetId_fkey" FOREIGN KEY ("snippetId") REFERENCES "Snippet"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SnippetToTag" ADD CONSTRAINT "_SnippetToTag_A_fkey" FOREIGN KEY ("A") REFERENCES "Snippet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SnippetToTag" ADD CONSTRAINT "_SnippetToTag_B_fkey" FOREIGN KEY ("B") REFERENCES "Tag"("id") ON DELETE CASCADE ON UPDATE CASCADE;
