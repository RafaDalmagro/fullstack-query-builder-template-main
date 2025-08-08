import express, { Request, Response } from "express";
import { knex } from "./database/knex";

const app = express();
app.use(express.json());

app.post("/courses", async (request: Request, response: Response) => {
    const { name } = request.body;

    // await knex("courses").insert({ name });
    await knex.raw("INSERT INTO courses (name) VALUES (?)", [name]);

    return response.status(201).json();
});

app.get("/courses", async (request: Request, response: Response) => {
    const courses = await knex("courses")
        .select("id", "name")
        .orderBy("name", "desc");

    return response.status(200).json(courses);
});

app.post("/modules", async (request: Request, response: Response) => {
    const { name, course_id } = request.body;

    await knex("course_modules").insert({ name, course_id });

    return response.status(201).json();
});

app.get("/modules", async (request: Request, response: Response) => {
    const modules = await knex("course_modules")
        .select()
        .orderBy("name", "desc");

    return response.status(200).json(modules);
});

app.get(
    "/courses/:id/modules",
    async (request: Request, response: Response) => {
        const courses = await knex("courses")
            .select(
                "course_modules.id",
                "course_modules.name AS module",
                "courses.name AS course"
            )
            .join("course_modules", "courses.id", "course_modules.course_id");
        // const modules = await knex("course").where({ course_id: id });

        return response.json(courses);
    }
);

app.put("/courses/:id", async (request: Request, response: Response) => {
    const { name, course_id } = request.body;

    await knex("course_modules").insert({ name, course_id });

    return response.status(200).json();
});

app.delete("/courses/:id", async (request: Request, response: Response) => {
    const { id } = request.params;

    await knex("courses").where({ id }).del();

    return response.status(204).json();
});

app.listen(3333, () => console.log(`Server is running on port 3333`));
