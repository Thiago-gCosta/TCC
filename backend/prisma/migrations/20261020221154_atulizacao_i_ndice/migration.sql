-- RenameIndex
ALTER TABLE `favoritos` RENAME INDEX `favoritos_usuarioId_fkey` TO `favoritos_usuarioId_idx`;

-- RenameIndex
ALTER TABLE `historicos` RENAME INDEX `historicos_usuarioId_fkey` TO `historicos_usuarioId_idx`;
