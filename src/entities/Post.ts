import { Entity, PrimaryKey, Property } from "@mikro-orm/core";

@Entity()
export class Post {
  @PrimaryKey()
  id!: number;

  @Property({ onCreate: () => new Date() })
  createdAt?: Date;

  @Property({
    type: "date",
    onCreate: () => new Date(),
    onUpdate: () => new Date(),
  })
  updatedAt?: Date;

  @Property({ type: "text" })
  title!: string;
}
