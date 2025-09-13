import { Migration } from '@mikro-orm/migrations';

export class Migration20250913105337_my_blank_migration extends Migration {

  override async up(): Promise<void> {
    this.addSql(`select 1`);
  }

  override async down(): Promise<void> {
    this.addSql(`select 1`);
  }

}
