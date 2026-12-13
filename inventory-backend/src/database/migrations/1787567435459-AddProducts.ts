import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProducts1787567435459 implements MigrationInterface {
    name = 'AddProducts1787567435459'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`products\` (
            \`id\` int NOT NULL AUTO_INCREMENT, 
            \`name\` varchar(200) NOT NULL, 
            \`description\` text NULL, 
            \`price\` decimal(10,2) NOT NULL, 
            \`images\` text NULL, 
            \`hasVariations\` tinyint NOT NULL DEFAULT 0, 
            \`isActive\` tinyint NOT NULL DEFAULT 1, 
            \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), 
            \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), 
            \`categoryId\` int NULL, 
            PRIMARY KEY (\`id\`)
        ) ENGINE=InnoDB`);

        await queryRunner.query(`ALTER TABLE \`products\` ADD CONSTRAINT \`FK_products_categories\` FOREIGN KEY (\`categoryId\`) REFERENCES \`categories\`(\`id\`) ON DELETE SET NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`products\` DROP FOREIGN KEY \`FK_products_categories\``);
        await queryRunner.query(`DROP TABLE \`products\``);
    }
}