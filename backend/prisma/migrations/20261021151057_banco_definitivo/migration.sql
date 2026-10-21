/*
  Warnings:

  - You are about to drop the column `tema` on the `configuracoes` table. All the data in the column will be lost.
  - You are about to drop the column `tipoUsuario` on the `usuarios` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `configuracoes` DROP COLUMN `tema`,
    ADD COLUMN `perfilVisao` ENUM('COMPLETA', 'PARCIAL', 'AUXILIAR') NOT NULL DEFAULT 'COMPLETA';

-- AlterTable
ALTER TABLE `usuarios` DROP COLUMN `tipoUsuario`;
