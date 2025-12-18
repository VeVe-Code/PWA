// mirage-e-portfolio-server.js
// Complete MirageJS fake API for the E-Portfolio system (20 modules)
// Usage: import { makeServer } from './mirage-e-portfolio-server';
//        if (process.env.NODE_ENV === 'development') makeServer({ environment: 'development' });

import { createServer, Model, RestSerializer } from 'miragejs';

export function makeServer({ environment = 'development' } = {}) {
  let server = createServer({
    environment,
    serializers: {
      application: RestSerializer,
    },

    models: {
      user: Model,
      profile: Model,
      medicalRecord: Model,
      course: Model,
      student: Model,
      assessment: Model,
      evaluationForm: Model,
      icd10: Model,
      score: Model,
      news: Model,
      order: Model,
      leave: Model,
      notification: Model,
      chatRoom: Model,
      message: Model,
      banner: Model,
      upload: Model,
      equipment: Model,
    },

    seeds(server) {
      // Users (including admin)
    server.create('user', {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@mail.com',
    password: 'admin123',   // ← ADD THIS
    role: 'admin',
    status: 'active'
  });

  server.create('user', {
    id: 'u2',
    name: 'Teacher One',
    email: 'teacher1@mail.com',
    password: 'teacher123', // ← ADD THIS
    role: 'teacher',
    status: 'active'
  });

  server.create('user', {
    id: 'u3',
    name: 'Student One',
    email: 'student1@mail.com',
    password: 'student123', // ← ADD THIS
    role: 'student',
    status: 'active'
  });
      // Profiles
      server.create('profile', { id: 'u1', bio: 'Administrator', preferredDisplayName: 'Admin', userId: 'u1' });
      server.create('profile', { id: 'u2', bio: 'Clinical teacher', preferredDisplayName: 'Teacher 1', userId: 'u2' });
      server.create('profile', { id: 'u3', bio: 'Medical student', preferredDisplayName: 'Student 1', userId: 'u3' });

      // Medical Records
      server.create('medicalRecord', { id: 'mr1', type: 'admission-note', hn: 'HN001', issueDate: '2025-01-01', ownerId: 'u3', sealed: false });
      server.create('medicalRecord', { id: 'mr2', type: 'discharge-summary', hn: 'HN002', issueDate: '2025-02-03', ownerId: 'u3', sealed: false });

      // Courses
      server.create('course', { id: 'c1', refId: 'CARD-101', title: 'Cardiology Basics', clinicianType: 'doctor' });
      server.create('course', { id: 'c2', refId: 'NURS-201', title: 'Nursing Fundamentals', clinicianType: 'nurse' });

      // Students
      server.create('student', { id: 's1', name: 'Student One', teacherId: 'u2', course:"English",year: 2025, level: '3' });
         server.create('student', { id: 's2', name: 'Student Two', teacherId: 'u2', course:"Bio",year: 2025, level: '2' });

      // Assessments
      server.create('assessment', { id: 'a1', title: 'Formative 1', formType: 'formative', ownerId: 'u2', status: 'created' });

      // Evaluation Forms
      server.create('evaluationForm', { id: 'ef1', title: 'Clinical Evaluation', type: 'formative' });

      // ICD-10 (sample)
      server.create('icd10', { id: 'I10', code: 'I10', description: 'Essential (primary) hypertension' });
      server.create('icd10', { id: 'E11', code: 'E11', description: 'Type 2 diabetes mellitus' });

server.create("student", {
  id: "s1",
  name: "Student One",
  course: "English",
  teacherId: "u2",
  year: 2025,
  level: "3"
});

server.create("student", {
  id: "s2",
  name: "Student Two",
  course: "Bio",
  teacherId: "u2",
  year: 2025,
  level: "2"
});

      // News
      server.create('news', { id: 'n1', title: 'Welcome to E-Portfolio', slug: 'welcome', status: 'active', contentPath: 'news/welcome.html' });



server.create('assessment', {
  id: 'a2',
  title: 'Summative Exam',
  formType: 'summative',
  ownerId: 'u2',
  status: 'published'
});
  server.create("student", {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    course: "Computer Science"
  });

  server.create("student", {
    id: 2,
    name: "Alice Smith",
    email: "alice@example.com",
    course: "Networking"
  });

  server.create("student", {
    id: 3,
    name: "Bob Chan",
    email: "bob@example.com",
    course: "Software Engineering"
  });



      // Orders
      server.create('order', { id: 'o1', orderType: 'work', ownerId: 'u2', status: 'open' });

      // Leave
      server.create('leave', { id: 'l1', userId: 'u3', status: 'pending', from: '2025-06-01', to: '2025-06-05' });

      // Notifications
      server.create('notification', { id: 'nt1', userId: 'u3', title: 'New assessment', unread: true });

      // Chat
      let room = server.create('chatRoom', { id: 'r1', name: 'General', members: ['u1','u2','u3'] });
      server.create('message', { id: 'm1', chatRoomId: room.id, senderId: 'u2', content: 'Welcome!', createdAt: new Date().toISOString() });

      // Banners
      server.create('banner', { id: 'b1', title: 'Site Banner', status: 'active' });

      // Uploads
      server.create('upload', { id: 'up1', path: 'uploads/profile/avatar-u3.png', name: 'avatar.png' });
      server.create("notification", {
  id: "n1",
  userId: "u1", // ← login user id နဲ့ တူရမယ်
  title: "Welcome",
  message: "This is your first notification",
  unread: true,
  createdAt: new Date().toISOString(),
});

server.create("notification", {
  id: "n2",
  userId: "u3",
  title: "Medical Record Updated",
  message: "Your medical record has been reviewed",
  unread: true,
  createdAt: new Date().toISOString(),
});
server.create("notification", {
  id: "n3",
  userId: "u3",
  title: "Medical Record Updated",
  message: "Your medical record has been reviewed",
  unread: true,
  createdAt: new Date().toISOString(),
});
server.create("notification", {
  id: "n3",
  userId: "u3",
  title: "Medical Record Updated",
  message: "Nay Kaung Lar",
  unread: true,
  createdAt: new Date().toISOString(),
});


      // Equipment
      server.create('equipment', { id: 'eq1', name: 'ECG Machine', code: 'ECG-001' });
    },

    routes() {
      // Host the API under /api to match user's base URLs
      this.namespace = '/api';
      // Delay to simulate network latency (development only)
      if (this.environment === 'development') this.timing = 400;

      // ---------- Helper utilities available inside routes ----------
      const getJson = (request) => {
        try { return JSON.parse(request.requestBody); } catch (e) { return {}; }
      };

      const parsePage = (request) => {
        const page = Number(request.queryParams.page || request.queryParams.page || 1);
        const pageSize = Number(request.queryParams.pageSize || request.queryParams.limit || 10);
        return { page, pageSize };
      };

      const paginate = (collection, request) => {
        const { page, pageSize } = parsePage(request);
        const total = collection.length;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const items = collection.slice(start, end);
        return { items, total, page, pageSize };
      };

      // Simple auth simulation: allow overriding user via X-Mock-User header or cookie 'next-auth.session-token'
      const getCurrentUser = (request) => {
        const mockUser = request.requestHeaders['x-mock-user'];
        if (mockUser) {
          // header value is user id (e.g. u1)
          return server.schema.find('user', mockUser)?.attrs || null;
        }
        const cookie = request.requestHeaders['cookie'] || '';
        const match = cookie.match(/next-auth.session-token=([^;]+)/);
        if (match) {
          const token = match[1];
          // we accept token equal to a user id for simplicity
          return server.schema.find('user', token)?.attrs || null;
        }
        return null; // unauthenticated
      };

      const requireAuth = (request, response) => {
        const user = getCurrentUser(request);
        if (!user) return new Response(401, {}, { error: 'Unauthorized', message: 'No session' });
        return user;
      };

      const requireAdmin = (request) => {
        const user = getCurrentUser(request);
        if (!user) return new Response(401, {}, { error: 'Unauthorized' });
        if (user.role !== 'admin') return new Response(403, {}, { error: 'Forbidden', message: 'Admin only' });
        return user;
      };

      // ---------- 1. Authentication ----------
      // this.get('/auth/:nextauth', (schema, request) => {
      //   // Mirror NextAuth route – return 200 with params for dev
      //   const nextauth = request.params.nextauth;
      //   return { message: 'next-auth handler (mock)', nextauth };
      // });

//       this.post('/auth/login', (schema, request) => {
//   const { email, password } = JSON.parse(request.requestBody);

//   const user = schema.users.where({ email }).models[0];
//   if (!user) {
//     return new Response(401, {}, { error: "Invalid email or password" });
//   }

//   if (user.password !== password) {
//     return new Response(401, {}, { error: "Invalid email or password" });
//   }

//   return {
//     token: user.id,
//     user: user.attrs
//   };
// });


this.post("/login", (schema, request) => {
  const { email, password } = JSON.parse(request.requestBody);

  let user = schema.users.findBy({ email, password });

  if (!user) {
    return new Response(
      401,
      {},
      { error: "Invalid email or password" }
    );
  }

  return {
    message: "Login successful",
    user: user.attrs,
    token: "fake-jwt"
  };
});

      this.post('/auth/federated-logout', (schema, request) => {
        // Accepts optional session (we ignore it) and return success
        return { message: 'Logout successful (mock)' };
      });

      // ---------- 2. IAM (Identity & Access Management) ----------
      this.get('/iam', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        // search q
        const q = (request.queryParams.q || '').toLowerCase();
        let users = schema.all('user').models.map(m => m.attrs);
        if (q) users = users.filter(u => u.name.toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q));
        const { items, total, page, pageSize } = paginate(users, request);
        return { users: items, total, page, pageSize };
      });

      this.post('/iam', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const body = getJson(request);
        // simple filtering example
        let users = schema.all('user').models.map(m => m.attrs);
        if (body.search) users = users.filter(u => (u.name||'').toLowerCase().includes((body.search||'').toLowerCase()));
        if (body.role && body.role !== 'all') users = users.filter(u => u.role === body.role);
        const { items, total, page, pageSize } = paginate(users, request);
        return { users: items, total, page, pageSize };
      });

      // Admin-only routes
      this.get('/iam/users', (schema, request) => {
        const admin = requireAdmin(request);
        if (admin instanceof Response) return admin;
        return schema.all('user');
      });

      this.post('/iam/users', (schema, request) => {
        const admin = requireAdmin(request);
        if (admin instanceof Response) return admin;
        const body = getJson(request);
        if (!body.email || !body.name || !body.role) return new Response(400, {}, { error: 'Bad Request', message: 'Missing required fields' });
        const u = schema.create('user', { ...body, status: body.status || 'active' });
        return new Response(201, {}, u.attrs);
      });

      this.get('/iam/users/:id', (schema, request) => {
        const admin = requireAdmin(request);
        if (admin instanceof Response) return admin;
        const user = schema.find('user', request.params.id);
        if (!user) return new Response(404, {}, { error: 'Not Found' });
        return user.attrs;
      });

      this.put('/iam/users/:id', (schema, request) => {
        const admin = requireAdmin(request);
        if (admin instanceof Response) return admin;
        const body = getJson(request);
        const user = schema.find('user', request.params.id);
        if (!user) return new Response(404, {}, { error: 'Not Found' });
        user.update(body);
        return user.attrs;
      });

      this.delete('/iam/users/:id', (schema, request) => {
        const admin = requireAdmin(request);
        if (admin instanceof Response) return admin;
        const user = schema.find('user', request.params.id);
        if (!user) return new Response(404, {}, { error: 'Not Found' });
        user.destroy();
        return new Response(204);
      });

   this.get('/api/iam/my-students', (schema, request) => {
    const user = requireAuth(request);
    if (user instanceof Response) return user;

    if (user.role !== 'teacher')
        return new Response(403, {}, { error: 'Forbidden' });

    const students = schema.where('student', { teacherId: user.id })
                           .models.map(m => m.attrs);

    return { students };
});

      // ---------- 3. Profile ----------
      this.get('/profile', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const profile = schema.find('profile', user.id) || schema.where('profile', { userId: user.id }).models[0];
        if (!profile) return new Response(404, {}, { error: 'Not Found' });
        return profile.attrs;
      });

      this.post('/profile', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const body = getJson(request);
        let profile = schema.find('profile', user.id) || schema.where('profile', { userId: user.id }).models[0];
        if (profile) { profile.update(body); return profile.attrs; }
        profile = schema.create('profile', { id: user.id, userId: user.id, ...body });
        return profile.attrs;
      });

      this.get('/profile/:base64Id', (schema, request) => {
        const decoded = Buffer.from(request.params.base64Id, 'base64').toString('utf8');
        const profile = schema.find('profile', decoded) || schema.where('profile', { userId: decoded }).models[0];
        if (!profile) return new Response(404, {}, { error: 'Not Found' });
        return profile.attrs;
      });

      this.post('/profile/attachments', (schema, request) => {
        // Expect form-data file — we'll mock response
        const fileName = 'upload-' + Date.now() + '.bin';
        const up = schema.create('upload', { id: `up${Date.now()}`, path: `uploads/${fileName}`, name: fileName });
        return { path: up.path, name: up.name };
      });

      this.get('/profile/avatar/:id', (schema, request) => {
        // Return path to avatar (binary in real world)
        const id = request.params.id;
        const upload = schema.where('upload', { id }).models[0];
        if (!upload) return new Response(404, {}, { error: 'Not Found' });
        return new Response(200, { 'Content-Type': 'image/png' }, `binary(${upload.path})`);
      });

      // ---------- 4. Medical Records ----------
      this.get('/medical-records', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const recs = schema.where('medicalRecord', { ownerId: user.id }).models.map(m => m.attrs);
        return recs;
      });

      this.post('/medical-records', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const body = getJson(request);
        if (!body.type) return new Response(400, {}, { error: 'Bad Request', message: 'type required' });
        const rec = schema.create('medicalRecord', { id: `mr${Date.now()}`, ownerId: user.id, ...body, sealed: false });
        return new Response(201, {}, rec.attrs);
      });

      this.patch('/medical-records', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const body = getJson(request);
        const rec = schema.find('medicalRecord', body.id);
        if (!rec) return new Response(404, {}, { error: 'Not Found' });
        if (rec.attrs.sealed) return new Response(409, {}, { error: 'Conflict', message: 'Record sealed' });
        rec.update(body);
        return rec.attrs;
      });

      this.get('/medical-records/list', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        let recs = schema.all('medicalRecord').models.map(m => m.attrs);
        if (request.queryParams.type) recs = recs.filter(r => r.type === request.queryParams.type);
        if (request.queryParams.search) recs = recs.filter(r => (r.hn||'').includes(request.queryParams.search));
        const p = paginate(recs, request);
        return { records: p.items, total: p.total, page: p.page, pageSize: p.pageSize };
      });

      this.get('/medical-records/items/:id', (schema, request) => {
        const rec = schema.find('medicalRecord', request.params.id);
        if (!rec) return new Response(404, {}, { error: 'Not Found' });
        return rec.attrs;
      });

      this.delete('/medical-records/items/:id', (schema, request) => {
        const rec = schema.find('medicalRecord', request.params.id);
        if (!rec) return new Response(404, {}, { error: 'Not Found' });
        rec.update({ deleted: true });
        return new Response(204);
      });

      this.get('/medical-records/items/:id/history', (schema, request) => {
        // Mock history
        const id = request.params.id;
        return [{ id: 'h1', medicalRecordId: id, action: 'created', at: '2025-01-01T00:00:00Z' }];
      });

      this.post('/medical-records/items/:id/seal', (schema, request) => {
        const rec = schema.find('medicalRecord', request.params.id);
        if (!rec) return new Response(404, {}, { error: 'Not Found' });
        rec.update({ sealed: true });
        return { message: 'Record sealed' };
      });

      this.post('/medical-records/uploads', (schema, request) => {
        const fileName = 'mr-upload-' + Date.now() + '.bin';
        const up = schema.create('upload', { id: `up${Date.now()}`, path: `uploads/${fileName}`, name: fileName });
        return { path: up.path, name: up.name };
      });

      this.get('/medical-records/equipments', (schema) => {
        return schema.all('equipment').models.map(m => m.attrs);
      });

      // ---------- 5. Courses ----------
      this.get('/courses/list', (schema, request) => {
        let courses = schema.all('course').models.map(m => m.attrs);
        if (request.queryParams.type) courses = courses.filter(c => c.clinicianType === request.queryParams.type);
        return courses;
      });

      this.get('/courses/active', (schema) => {
        return schema.all('course').models.map(m => m.attrs).slice(0, 5);
      });

      this.post('/courses/create', (schema, request) => {
        const body = getJson(request);
        if (!body.refId || !body.title) return new Response(400, {}, { error: 'Bad Request' });
        const course = schema.create('course', { id: `c${Date.now()}`, ...body });
        return new Response(201, {}, course.attrs);
      });

      this.get('/courses/item/:refId', (schema, request) => {
        const refId = request.params.refId;
        const course = schema.where('course', { refId }).models[0];
        if (!course) return new Response(404, {}, { error: 'Not Found' });
        return course.attrs;
      });

      this.get('/courses/item/:refId/categories', (schema, request) => {
        // Mock categories
        return [{ id: 'cat1', name: 'Core' }, { id: 'cat2', name: 'Optional' }];
      });

      this.get('/courses/filter/:clinicianType', (schema, request) => {
        const type = request.params.clinicianType;
        const courses = schema.where('course', { clinicianType: type }).models.map(m => m.attrs);
        return courses;
      });

      // ---------- 6. Students ----------
      this.get('/students', (schema, request) => {
        const teacherId = request.queryParams.teacherId;
        if (!teacherId) return new Response(400, {}, { error: 'Bad Request', message: 'teacherId required' });
        const students = schema.where('student', { teacherId }).models.map(m => m.attrs);
        return { students };
      });

      this.get('/students/current', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        const student = schema.where('student', { id: user.id }).models[0];
        if (!student) return new Response(404, {}, { error: 'Not Found' });
        return student.attrs;
      });

      this.get('/students/assessments/:assessmentType', (schema, request) => {
        const t = request.params.assessmentType;
        const assessments = schema.where('assessment', { formType: t }).models.map(m => m.attrs);
        return assessments;
      });

      // ---------- 7. Assessments ----------
      this.get('/assessments', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        let as = schema.all('assessment').models.map(m => m.attrs);
        if (request.queryParams.search) as = as.filter(a => (a.title||'').toLowerCase().includes(request.queryParams.search.toLowerCase()));
        const p = paginate(as, request);
        return { assessments: p.items, total: p.total, page: p.page, limit: p.pageSize };
      });

      this.post('/assessments', (schema, request) => {
        const body = getJson(request);
        let as = schema.all('assessment').models.map(m => m.attrs);
        if (body.formType && body.formType !== 'all') as = as.filter(a => a.formType === body.formType);
        const p = paginate(as, request);
        return { assessments: p.items, total: p.total, page: p.page, limit: p.pageSize };
      });

      this.post('/assessments/create', (schema, request) => {
        const body = getJson(request);
        if (!body.title) return new Response(400, {}, { error: 'Bad Request' });
        const a = schema.create('assessment', { id: `a${Date.now()}`, ...body });
        return new Response(201, {}, a.attrs);
      });

      this.get('/assessments/list/:formtype', (schema, request) => {
        const type = request.params.formtype;
        const as = schema.where('assessment', { formType: type }).models.map(m => m.attrs);
        return as;
      });

      // ---------- 8. Evaluation Forms ----------
      this.get('/evaluation-forms', (schema) => schema.all('evaluationForm'));
      this.post('/evaluation-forms', (schema, request) => {
        const body = getJson(request);
        const ef = schema.create('evaluationForm', { id: `ef${Date.now()}`, ...body });
        return ef.attrs;
      });
      this.get('/evaluation-forms/items/:id', (schema, request) => {
        const ef = schema.find('evaluationForm', request.params.id);
        if (!ef) return new Response(404, {}, { error: 'Not Found' });
        return ef.attrs;
      });
      this.get('/evaluation-forms/list/:formtype', (schema, request) => {
        const type = request.params.formtype;
        return schema.where('evaluationForm', { type }).models.map(m => m.attrs);
      });

      // ---------- 9. ICD-10 ----------
      this.get('/icd10', (schema, request) => {
        let codes = schema.all('icd10').models.map(m => m.attrs);
        if (request.queryParams.search) codes = codes.filter(c => (c.code + ' ' + c.description).toLowerCase().includes(request.queryParams.search.toLowerCase()));
        const p = paginate(codes, request);
        return { codes: p.items, total: p.total, page: p.page, pageSize: p.pageSize };
      });
      this.get('/icd10/:id', (schema, request) => {
        const c = schema.find('icd10', request.params.id);
        if (!c) return new Response(404, {}, { error: 'Not Found' });
        return c.attrs;
      });

      // ---------- 10. Scores ----------
//       this.post('/scores/students', (schema, request) => {
//         const body = getJson(request);
//         if (!body.studentId) return new Response(400, {}, { error: 'Bad Request' });
//         const s = schema.create('score', { id: `sc${Date.now()}`, ...body });
//         return s.attrs;
//       });
// //     

//       this.get('/scores/students/list', (schema, request) => {
//         let list = schema.all('score').models.map(m => m.attrs);
//         if (request.queryParams.year) list = list.filter(l => String(l.year) === String(request.queryParams.year));
//         return list;
//       });

      // ✅ GET students for teacher (THIS WAS MISSING)
      // this.get("/teacher/students", (schema, request) => {
      //   const teacher = requireTeacher(request, schema);
      //   if (teacher instanceof Response) return teacher;

      //   const students = schema.students.where({
      //     teacherId: teacher.id
      //   }).models.map(s => s.attrs);

      //   return { students };
      // });
      this.get("/teacher/students", (schema, request) => {
  const user = getCurrentUser(request);

  if (!user) {
    return new Response(401, {}, { error: "Unauthorized" });
  }

  if (user.role !== "teacher") {
    return new Response(403, {}, { error: "Forbidden" });
  }

  const students = schema.students
    .where({ teacherId: user.id })
    .models.map(s => s.attrs);

  return { students };
});

  //     // ✅ POST score
  //  this.post("/scores/students", (schema, request) => {
  //       const teacher = requireTeacher(request, schema);
  //       if (teacher instanceof Response) return teacher;

  //       let body;
  //       try {
  //         body = JSON.parse(request.requestBody);
  //       } catch (err) {
  //         console.error("Invalid JSON:", request.requestBody);
  //         return new Response(400, {}, { error: "Invalid JSON" });
  //       }

  //       const { studentId, teacherScore, year, level } = body;
  //       if (!studentId || teacherScore == null) {
  //         return new Response(400, {}, { error: "Missing fields" });
  //       }

  //       const student = schema.students.find(studentId);
  //       if (!student) return new Response(404, {}, { error: "Student not found" });

  //       if (student.attrs.teacherId !== teacher.id) {
  //         return new Response(403, {}, { error: "Not your student" });
  //       }

  //       const score = schema.scores.create({
  //         studentId,
  //         teacherId: teacher.id,
  //         teacherScore,
  //         year,
  //         level,
  //       });

  //       return score.attrs;
  //     });
this.post("/scores/students", (schema, request) => {
  const user = getCurrentUser(request);

  if (!user || user.role !== "teacher") {
    return new Response(403, {}, { error: "Forbidden" });
  }

  let attrs = JSON.parse(request.requestBody);

  const score = schema.scores.create({
    ...attrs,
    teacherId: user.id
  });

  return { message: "Score saved", score: score.attrs };
});
this.get("/scores/my-students", (schema, request) => {
  const user = getCurrentUser(request);

  const scores = schema.scores.all().models
    .filter(s => s.attrs.teacherId === user.id)
    .map(s => {
      const student = schema.students.find(s.attrs.studentId);
      return {
        ...s.attrs,
        studentName: student?.attrs.name
      };
    });

  return { scores };
});

    

      this.get('/scores/students/:id', (schema, request) => {
        const s = schema.find('score', request.params.id);
        if (!s) return new Response(404, {}, { error: 'Not Found' });
        return s.attrs;
      });

      this.get('/scores/years', (schema) => ({ years: [2024, 2025] }));

      this.post('/scores/360/bulk-update', (schema, request) => {
        const body = getJson(request);
        const updated = [];
        body.scores?.forEach(item => {
          const sc = schema.where('score', { studentId: item.studentId }).models[0];
          if (sc) { sc.update(item); updated.push(sc.attrs); }
        });
        return { updatedCount: updated.length, updated };
      });

      this.get('/scores/selectors', () => ({ years: [2024,2025], levels: ['1','2','3'] }));

      this.post('/scores/uploads', (schema, request) => {
        const fileName = 'scores-' + Date.now() + '.csv';
        const up = schema.create('upload', { id: `up${Date.now()}`, path: `uploads/${fileName}`, name: fileName });
        return up.attrs;
      });

      this.get('/scores/attachments/:path', (schema, request) => {
        // Return upload by path
        const up = schema.where('upload', { path: request.params.path }).models[0];
        if (!up) return new Response(404, {}, { error: 'Not Found' });
        return up.attrs;
      });

      this.get('/scores/proxy/:dummy', () => ({ message: 'proxy ok' }));

      // ---------- 11. Session ----------
      this.get('/session', (schema, request) => {
        const user = getCurrentUser(request);
        if (!user) return new Response(401, {}, { error: 'Unauthorized' });
        return { session: { user } };
      });

      // ---------- 12. News ----------
      this.get('/news', (schema, request) => {
        let items = schema.all('news').models.map(m => m.attrs);
        if (request.queryParams.status && request.queryParams.status !== 'all') items = items.filter(n => n.status === request.queryParams.status);
        return items;
      });

      this.post('/news', (schema, request) => {
        const body = getJson(request);
        const n = schema.create('news', { id: `n${Date.now()}`, ...body });
        return new Response(201, {}, n.attrs);
      });

      this.get('/news/list', (schema, request) => {
        const list = schema.all('news').models.map(m => m.attrs);
        const p = paginate(list, request);
        return { news: p.items, total: p.total, page: p.page, pageSize: p.pageSize };
      });

      this.get('/news/active', (schema) => schema.where('news', { status: 'active' }).models.map(m => m.attrs));

      this.get('/news/item/:id', (schema, request) => {
        const n = schema.find('news', request.params.id);
        if (!n) return new Response(404, {}, { error: 'Not Found' });
        return n.attrs;
      });

      this.get('/news/slug/:slug', (schema, request) => {
        const n = schema.all('news').models.map(m => m.attrs).find(x => x.slug === request.params.slug);
        if (!n) return new Response(404, {}, { error: 'Not Found' });
        return n;
      });

      this.get('/news/content/:path', (schema, request) => {
        // Return a dummy HTML content
        return new Response(200, { 'Content-Type': 'text/html' }, `<h1>News content for ${request.params.path}</h1>`);
      });

      this.get('/news/uploads/:path', (schema, request) => {
        const up = schema.where('upload', { path: `uploads/${request.params.path}` }).models[0];
        if (!up) return new Response(404, {}, { error: 'Not Found' });
        return up.attrs;
      });
      this.get("/news/:id", (schema, request) => {
  const id = request.params.id;
  const item = schema.find("news", id);
  return item ? item.attrs : new Response(404);
 });
 this.del("/news/:id", (schema, request) => {
  let id = request.params.id;
  return schema.news.find(id).destroy();
});
 this.put("/news/:id", (schema, request) => {
  const id = request.params.id;
  const body = JSON.parse(request.requestBody);
  const item = schema.find("news", id);

  if (!item) return new Response(404, {}, { error: "Not Found" });

  item.update(body);
  return item.attrs;
});

      // ---------- 13. Orders ----------
      this.get('/orders', (schema, request) => {
        let orders = schema.all('order').models.map(m => m.attrs);
        if (request.queryParams.orderType) orders = orders.filter(o => o.orderType === request.queryParams.orderType);
        return orders;
      });

      this.post('/orders', (schema, request) => {
        const body = getJson(request);
        const o = schema.create('order', { id: `o${Date.now()}`, ...body });
        return new Response(201, {}, o.attrs);
      });

      this.get('/orders/list', (schema, request) => {
        const list = schema.all('order').models.map(m => m.attrs);
        const p = paginate(list, request);
        return { orders: p.items, total: p.total, page: p.page, pageSize: p.pageSize };
      });

      this.get('/orders/:id', (schema, request) => {
        const o = schema.find('order', request.params.id);
        if (!o) return new Response(404, {}, { error: 'Not Found' });
        return o.attrs;
      });

      this.post('/orders/:id/cancel', (schema, request) => {
        const o = schema.find('order', request.params.id);
        if (!o) return new Response(404, {}, { error: 'Not Found' });
        o.update({ status: 'cancelled' });
        return o.attrs;
      });

      // ---------- 14. Leave Management ----------
      // this.get('/leave', (schema, request) => schema.all('leave'));
      this.get('/leave', (schema) => {
  return schema.all('leave').models.map(m => m.attrs);
});

      this.post('/leave', (schema, request) => {
        const body = getJson(request);
        const l = schema.create('leave', { id: `l${Date.now()}`, ...body });
        return { message: 'Leave request created', leaveRequest: l.attrs };
      });

      this.get('/leave/my-leaves', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        return schema.where('leave', { userId: user.id }).models.map(m => m.attrs);
      });

      this.get('/leave/pending-approvals', (schema, request) => schema.where('leave', { status: 'pending' }).models.map(m => m.attrs));

      this.post('/leave/approve', (schema, request) => {
        const body = getJson(request);
        const lr = schema.find('leave', body.leaveRequestId);
        if (!lr) return new Response(404, {}, { error: 'Not Found' });
        lr.update({ status: body.action === 'approve' ? 'approved' : 'rejected', approverComment: body.comment });
        return lr.attrs;
      });

      this.post('/leave/cancel', (schema, request) => {
        const body = getJson(request);
        const lr = schema.find('leave', body.leaveRequestId);
        if (!lr) return new Response(404, {}, { error: 'Not Found' });
        lr.update({ status: 'cancelled', cancelReason: body.reason });
        return lr.attrs;
      });

      this.get('/leave/settings', (schema) => ({ leaveTypes: [{ id: 'annual', name: 'Annual' }], userBalances: [{ userId: 'u3', balance: 10 }] }));

      // ---------- 15. Notifications ----------
      this.get('/notifications', (schema, request) => {
        const user = requireAuth(request);
        if (user instanceof Response) return user;
        let items = schema.where('notification', { userId: user.id }).models.map(m => m.attrs);
        if (request.queryParams.unreadOnly === 'true') items = items.filter(i => i.unread);
        const p = paginate(items, request);
        return { notifications: p.items, total: p.total, unreadCount: items.filter(i => i.unread).length, page: p.page, pageSize: p.pageSize };
      });

      this.post('/notifications', (schema, request) => {
        const body = getJson(request);
        if (body.markAll) {
          schema.where('notification', {}).models.forEach(n => n.update({ unread: false }));
          return { message: 'Updated', updatedCount: schema.all('notification').length };
        }
        const updatedCount = 0;
        (body.notificationIds || []).forEach(id => {
          const n = schema.find('notification', id);
          if (n) n.update({ unread: false });
        });
        return { message: 'Updated', updatedCount: body.notificationIds?.length || 0 };
      });

      // ---------- 16. Chat ----------
this.get('/chats/rooms', (schema) =>
  schema.all('chatRoom').models.map(m => m.attrs)
);

this.get('/chats/:chatRoomId/messages', (schema, request) => {
  const roomId = request.params.chatRoomId;

  return schema
    .where('message', { chatRoomId: roomId })
    .models
    .map(m => m.attrs)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
});

this.post('/chats/:chatRoomId/messages', (schema, request) => {
  const body = getJson(request);

  const msg = schema.create('message', {
    id: `m${Date.now()}`,
    chatRoomId: request.params.chatRoomId,
    ...body,
    createdAt: new Date().toISOString(),
  });

  return msg.attrs;
});

      // ---------- 17. Health Checks ----------
      this.get('/healthz', () => ({ status: 'ok', timestamp: new Date().toISOString() }));
      this.get('/healthz/db-check', () => ({ db: 'ok' }));
      this.get('/healthz/version', () => ({ version: '0.0.1-mock' }));

      // ---------- 18. Files & Uploads ----------
      this.get('/uploads/:path', (schema, request) => {
        const up = schema.where('upload', { path: `uploads/${request.params.path}` }).models[0];
        if (!up) return new Response(404, {}, { error: 'Not Found' });
        return up.attrs;
      });

      // ---------- 19. Banners ----------
//       this.get('/banners', (schema, request) => {
//         let banners = schema.all('banner').models.map(m => m.attrs);
//         if (request.queryParams.status && request.queryParams.status !== 'all') banners = banners.filter(b => b.status === request.queryParams.status);
//         return banners;
//       });
//     this.put("/banners/:id", (schema, request) => {
//   let id = request.params.id;
//   let attrs = JSON.parse(request.requestBody);
//   let banner = schema.banners.find(id);
//   return banner.update(attrs);
// });
//       this.post('/banners', (schema, request) => {
//         const body = getJson(request);
//         const b = schema.create('banner', { id: `b${Date.now()}`, ...body });
//         return new Response(201, {}, b.attrs);
//       });

//       this.get('/banners/active', (schema) => schema.where('banner', { status: 'active' }).models.map(m => m.attrs));
//       this.get('/banners/list', (schema, request) => {
//         const list = schema.all('banner').models.map(m => m.attrs);
//         const p = paginate(list, request);
//         return { banners: p.items, total: p.total, page: p.page, pageSize: p.pageSize };
//       });
//       this.get('/banners/item/:id', (schema, request) => schema.find('banner', request.params.id) || new Response(404, {}, { error: 'Not Found' }));

      // ---------- 20. Key Schemas are modelled above ----------
      // -------- BANNERS --------

this.get('/banners', (schema, request) => {
  let banners = schema.all('banner').models.map(m => m.attrs);
  if (request.queryParams.status && request.queryParams.status !== 'all')
    banners = banners.filter(b => b.status === request.queryParams.status);
  return banners;
});

// GET single banner by ID
this.get('/banners/:id', (schema, request) => {
  const id = request.params.id;
  const banner = schema.find('banner', id);
  if (!banner) return new Response(404, {}, { error: "Not Found" });
  return banner.attrs;
});

// CREATE
this.post('/banners', (schema, request) => {
  const body = JSON.parse(request.requestBody);
  const banner = schema.create('banner', {
    id: `b${Date.now()}`,
    ...body
  });
  return new Response(201, {}, banner.attrs);
});

// UPDATE
this.put('/banners/:id', (schema, request) => {
  const id = request.params.id;
  const body = JSON.parse(request.requestBody);
  const banner = schema.find('banner', id);
  if (!banner) return new Response(404, {}, { error: "Not Found" });
  banner.update(body);
  return banner.attrs;
});
this.delete('/banners/:id', (schema, request) => {
  const id = request.params.id;
  const banner = schema.find('banner', id);

  if (!banner) {
    return new Response(404, {}, { error: "Not Found" });
  }

  banner.destroy();
  return new Response(204);
});

      // Fallback for any unhandled requests under /api – return 404 with JSON
      this.passthrough((request) => {
        // Allow external domains to passthrough if needed in dev
        return false; // do not passthrough by default
      });

    }
  });

  return server;
}
