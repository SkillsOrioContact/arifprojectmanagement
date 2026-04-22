# Construction Management System

A comprehensive full-stack web application for managing civil construction projects, built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## 🏗️ Features

### Core Modules
- **Project Management** - Track projects, phases, milestones, and budgets
- **Worker Management** - Manage workforce, assignments, and time tracking
- **Equipment Management** - Track equipment, maintenance, and utilization
- **Material Management** - Inventory control and purchase orders
- **Financial Management** - Budgets, invoices, and payments
- **Task Management** - Assign and track tasks with subtasks
- **Document Management** - Store and organize project documents
- **Safety & Compliance** - Issue tracking and safety inspections

### Technical Features
- TypeScript for type safety
- Prisma ORM for database management
- RESTful API architecture
- Responsive design with Tailwind CSS
- Real-time dashboard with charts
- Role-based access control (planned)
- Audit logging
- File upload support

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Relational database
- **JWT** - Authentication (planned)
- **bcryptjs** - Password hashing

### DevOps
- **Vercel** - Frontend deployment
- **Railway/Render** - Backend & database hosting
- **GitHub Actions** - CI/CD (planned)

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL 14+
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
cd construction-management-system
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file and update the values:

```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL` - Your PostgreSQL connection string
- `JWT_SECRET` - A secure random string for JWT tokens
- Other optional configurations

### 4. Set Up Database

Make sure PostgreSQL is running, then:

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push

# (Optional) Seed database with sample data
npm run db:seed
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
construction-management-system/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── projects/
│   │   │   ├── workers/
│   │   │   ├── equipment/
│   │   │   └── materials/
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── projects/          # Project pages
│   │   ├── workers/           # Worker pages
│   │   ├── equipment/         # Equipment pages
│   │   ├── materials/         # Materials pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── dashboard/         # Dashboard components
│   │   └── forms/             # Form components
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client
│   │   ├── utils.ts           # Utility functions
│   │   └── prisma-queries.ts  # Query helpers
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── styles/
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🗄️ Database Schema

The application uses a comprehensive PostgreSQL schema with the following main entities:

- **Users** - System users with role-based access
- **Projects** - Construction projects with budgets and timelines
- **Tasks** - Project tasks with assignments and subtasks
- **Workers** - Workforce management with skills and certifications
- **Equipment** - Machinery and tools with maintenance tracking
- **Materials** - Inventory and supply chain management
- **Invoices** - Financial billing and payments
- **Documents** - Project documentation
- **Issues** - Safety and quality issue tracking
- **Audit Logs** - System activity tracking

See `prisma/schema.prisma` for the complete schema definition.

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma Client
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with sample data
```

## 🔌 API Endpoints

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project by ID
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Workers
- `GET /api/workers` - List all workers
- `POST /api/workers` - Create new worker
- `GET /api/workers/[id]` - Get worker by ID
- `PUT /api/workers/[id]` - Update worker
- `DELETE /api/workers/[id]` - Delete worker

### Equipment
- `GET /api/equipment` - List all equipment
- `POST /api/equipment` - Create new equipment
- `GET /api/equipment/[id]` - Get equipment by ID
- `PUT /api/equipment/[id]` - Update equipment
- `DELETE /api/equipment/[id]` - Delete equipment

### Materials
- `GET /api/materials` - List all materials
- `POST /api/materials` - Create new material
- `GET /api/materials/[id]` - Get material by ID
- `PUT /api/materials/[id]` - Update material
- `DELETE /api/materials/[id]` - Delete material

## 🎨 UI Components

The application includes reusable components:
- Stat cards for metrics
- Data tables with sorting and pagination
- Forms with validation
- Charts and graphs
- Status badges
- Progress bars
- Modal dialogs
- Navigation sidebar

## 🔐 Security

- **Authentication** - JWT-based auth (to be implemented)
- **Authorization** - Role-based access control
- **Password Hashing** - bcryptjs
- **Input Validation** - Zod schema validation
- **SQL Injection Prevention** - Prisma ORM parameterized queries
- **XSS Protection** - React's built-in escaping

## 📊 Dashboard Features

- Project overview with statistics
- Budget vs actual spending charts
- Worker utilization metrics
- Equipment status tracking
- Task completion rates
- Timeline visualizations
- Recent activity feed
- Alert notifications

## 🚧 Roadmap

### Phase 1 (Current)
- ✅ Project structure setup
- ✅ Database schema design
- ✅ Basic CRUD operations
- ✅ Landing page

### Phase 2 (In Progress)
- [ ] Dashboard implementation
- [ ] Project management module
- [ ] Worker management module
- [ ] Equipment tracking
- [ ] Material inventory

### Phase 3 (Planned)
- [ ] Authentication system
- [ ] Role-based access control
- [ ] Real-time updates with Socket.io
- [ ] File upload functionality
- [ ] PDF report generation
- [ ] Email notifications
- [ ] Mobile responsive optimization

### Phase 4 (Future)
- [ ] Advanced analytics
- [ ] Gantt charts
- [ ] Resource leveling
- [ ] Integration with accounting software
- [ ] Mobile app (React Native)
- [ ] Offline mode support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support, email support@construction-management.com or open an issue in the repository.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Tailwind CSS team for the utility-first CSS framework
- All contributors to this project

---

Built with ❤️ for the construction industry
