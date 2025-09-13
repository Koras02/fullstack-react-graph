import { Entity, PrimaryKey, Property } from "@mikro-orm/core";
import { Field, Int, ObjectType } from "type-graphql";

@ObjectType()
@Entity()
export class Post {
  @Field()
  @PrimaryKey()
  id!: number;

  @Field(() => String)
  @Property({ onCreate: () => new Date() })
  createdAt?: Date;

  @Field(() => String)
  @Property({
    type: "date",
    onCreate: () => new Date(),
    onUpdate: () => new Date(),
  })
  updatedAt?: Date;

  @Field()
  @Property({ type: "text" })
  title!: string;
}
