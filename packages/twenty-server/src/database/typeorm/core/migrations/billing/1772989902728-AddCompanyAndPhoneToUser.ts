import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCompanyAndPhoneToUser1772989902728 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "core"."user"
            ADD COLUMN "companyName" character varying,
            ADD COLUMN "phone" character varying
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "core"."user"
            DROP COLUMN "companyName",
            DROP COLUMN "phone"
        `);
    }

}
