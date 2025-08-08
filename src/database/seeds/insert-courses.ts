import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Inserts seed entries
    await knex("courses").insert([
        { name: "Typescript" },
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "Git" },
        { name: "Github" },
        { name: "Banco de dados" },
        { name: "HTML" },
        { name: "CSS" },
    ]);
}
