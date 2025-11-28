// src/mirage/server.js
import { createServer, Response } from "miragejs";

export function makeServer() {
  return createServer({
    seeds(server) {
      // Users
      server.db.loadData({
        users: [
          {
            id: "1",
            name: "Admin User",
            email: "admin@mail.com",
            role: "admin",
            avatar: "/fake/avatar/admin.png"
          },
          {
            id: "2",
            name: "Teacher One",
            email: "teacher@mail.com",
            role: "teacher",
            avatar: "/fake/avatar/teacher.png"
          }
        ],

        courses: [
          { id: "1", title: "Math Level 1", progress: 40 },
          { id: "2", title: "English Level 2", progress: 75 }
        ],

        medicalRecords: [
          { id: "1", sealed: false, diagnosis: "Healthy", updatedAt: "2024-01-10" },
          { id: "2", sealed: true, diagnosis: "Restricted", updatedAt: "2024-01-05" }
        ],

        students: [
          { id: "101", name: "Student A", grade: "Grade 5" },
          { id: "102", name: "Student B", grade: "Grade 6" }
        ]
      });
    },

    routes() {
      this.namespace = "/api";

      // -------------------------------
      // AUTH (IAM)
      // -------------------------------

      this.post("/auth/login", (schema, req) => {
        let { email, password } = JSON.parse(req.requestBody);

        if (email === "admin@gmail.com" && password === "123456") {
          return {
            token: "fake-admin-token",
            user: schema.db.users.find("1")
          };
        }

        return new Response(
          400,
          {},
          { message: "Invalid email or password" }
        );
      });

      this.post("/auth/logout", () => {
        return { message: "Logged out" };
      });

      this.post("/auth/refresh", () => {
        return { token: "new-fake-token" };
      });

      // -------------------------------
      // PROFILE
      // -------------------------------
      this.get("/profile", (schema) => {
        return schema.db.users.find("1");
      });

      this.put("/profile", (schema, req) => {
        let body = JSON.parse(req.requestBody);
        schema.db.users.update("1", body);
        return schema.db.users.find("1");
      });

      // Upload Avatar
      this.post("/profile/avatar", () => {
        return {
          message: "Avatar uploaded",
          url: "/fake/avatar/new-avatar.png"
        };
      });

      // Upload Attachments
      this.post("/profile/attachments", () => {
        return {
          id: "att-1",
          filename: "uploaded-file.pdf",
          url: "/fake/uploads/uploaded-file.pdf"
        };
      });

      // -------------------------------
      // COURSES
      // -------------------------------
      this.get("/courses", (schema, req) => {
        let page = Number(req.queryParams.page || 1);
        let size = 10;

        let allCourses = schema.db.courses;
        let start = (page - 1) * size;
        let end = start + size;

        return {
          page,
          total: allCourses.length,
          data: allCourses.slice(start, end)
        };
      });

      this.get("/courses/:id", (schema, req) => {
        let item = schema.db.courses.find(req.params.id);

        if (!item) {
          return new Response(404, {}, { message: "Course not found" });
        }

        return item;
      });

      // -------------------------------
      // MEDICAL RECORDS
      // -------------------------------
      this.get("/medical-records", (schema) => {
        return schema.db.medicalRecords;
      });

      this.put("/medical-records/:id", (schema, req) => {
        let body = JSON.parse(req.requestBody);
        let id = req.params.id;

        let record = schema.db.medicalRecords.find(id);
        if (!record) {
          return new Response(404, {}, { message: "Record not found" });
        }

        if (record.sealed === true) {
          return new Response(403, {}, { message: "Record is sealed" });
        }

        schema.db.medicalRecords.update(id, body);
        return schema.db.medicalRecords.find(id);
      });

      // -------------------------------
      // TEACHER → MY STUDENTS
      // -------------------------------
      this.get("/my-students", (schema) => {
        return schema.db.students;
      });

      // -------------------------------
      // GENERIC 404
      // -------------------------------
      this.passthrough();
    }
  });
}
