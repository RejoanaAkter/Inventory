import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddVariations1788000000000 implements MigrationInterface {
  name = 'AddVariations1788000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`variation_types\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`name\` varchar(100) NOT NULL,
        UNIQUE INDEX \`IDX_variation_types_name\` (\`name\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`variations\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`name\` varchar(100) NOT NULL,
        \`image\` varchar(500) NULL,
        \`typeId\` int NULL,
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      ALTER TABLE \`variations\`
      ADD CONSTRAINT \`FK_variations_type\`
      FOREIGN KEY (\`typeId\`) REFERENCES \`variation_types\`(\`id\`)
      ON DELETE CASCADE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`variations\` DROP FOREIGN KEY \`FK_variations_type\``);
    await queryRunner.query(`DROP TABLE \`variations\``);
    await queryRunner.query(`DROP TABLE \`variation_types\``);
  }
}