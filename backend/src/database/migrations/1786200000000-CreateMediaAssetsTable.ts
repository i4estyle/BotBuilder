import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateMediaAssetsTable1786200000000 implements MigrationInterface {
  name = 'CreateMediaAssetsTable1786200000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS \`BB_MEDIA_ASSET\` (
        \`ID\` int NOT NULL AUTO_INCREMENT,
        \`FILENAME\` varchar(120) NOT NULL,
        \`MIME_TYPE\` varchar(50) NOT NULL,
        \`SIZE\` int NOT NULL,
        \`SHA256\` varchar(64) NOT NULL,
        \`DATA\` mediumblob NOT NULL,
        \`CREATED_AT\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        \`UPDATED_AT\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        \`DELETED_AT\` timestamp NULL DEFAULT NULL,
        PRIMARY KEY (\`ID\`),
        UNIQUE KEY \`UQ_MEDIA_ASSET_FILENAME\` (\`FILENAME\`),
        KEY \`IDX_MEDIA_ASSET_SHA256\` (\`SHA256\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS `BB_MEDIA_ASSET`');
  }
}
