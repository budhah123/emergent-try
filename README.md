# Assignment Access System

A modern, frontend-only web application built with Next.js for managing and accessing assignments. This system features separate portals for administrators and students with a beautiful, responsive UI.

## 🌟 Features

### Admin Portal
- **Authentication**: Mock admin login (no backend required)
- **Dashboard**: Clean, intuitive interface for managing assignments
- **CRUD Operations**: 
  - Create new assignments with title, description, subject, credit price, and file upload (UI only)
  - Edit existing assignments
  - Delete assignments
  - View all assignments in a data table

### Student Portal
- **Authentication**: 
  - Student login (mock authentication)
  - New student registration
- **Dashboard**: 
  - View all available assignments
  - See locked/unlocked assignment states
  - Display credit balance in real-time
  - Visual indicators for assignment status
- **Assignment Unlocking**: Two methods available
  1. **Use Credits**: Unlock assignments by spending credits
     - Shows current balance, required amount, and balance after unlock
     - Validates sufficient credits
  2. **Upload Documents**: Unlock by uploading 3 documents (PDF/DOC)
     - File upload validation (UI only)
     - Disable unlock button until 3 files are uploaded
     - Real-time upload counter
- **Payment System** (UI Simulation):
  - Choose from multiple credit packages (50, 100, 200, 500 credits)
  - Select payment method (eSewa or Khalti)
  - Mock payment form with success confirmation
  - Automatic credit balance update after "payment"

## 🚀 Tech Stack

- **Framework**: Next.js 14.2.3 (App Router)
- **Language**: JavaScript/React
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Context API

## 📁 Project Structure

```
/app
├── app/
│   ├── page.js                          # Landing page (role selection)
│   ├── layout.js                        # Root layout with AppProvider
│   ├── globals.css                      # Global styles
│   ├── context/
│   │   └── AppContext.js                # Global state management
│   ├── admin/
│   │   ├── login/page.js                # Admin login
│   │   └── dashboard/page.js            # Admin dashboard with CRUD
│   └── student/
│       ├── login/page.js                # Student login
│       ├── register/page.js             # Student registration
│       ├── dashboard/page.js            # Student dashboard
│       └── payment/page.js              # Payment simulation
├── components/
│   └── ui/                              # shadcn/ui components
├── lib/
│   └── utils.js                         # Utility functions
└── package.json                         # Dependencies

```

## 🎯 Getting Started

### Prerequisites
- Node.js 18+ installed
- Yarn package manager

### Installation

1. Clone the repository
```bash
cd /app
```

2. Install dependencies
```bash
yarn install
```

3. Run the development server
```bash
yarn dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 🔐 Demo Credentials

### Admin
- **Email**: admin@test.com
- **Password**: admin

### Student
- **Email**: student@test.com
- **Password**: password

## 💡 Usage Guide

### For Administrators

1. **Login**: Click "Login as Admin" on the home page
2. **View Assignments**: See all assignments in a table format
3. **Add Assignment**: 
   - Click "Add Assignment" button
   - Fill in title, description, subject, credit price
   - Optionally upload a file (UI only)
   - Click "Create Assignment"
4. **Edit Assignment**: Click the edit icon next to any assignment
5. **Delete Assignment**: Click the delete icon and confirm

### For Students

1. **Register/Login**: 
   - New users: Click "Student Register" and create an account
   - Existing users: Click "Student Login"
2. **View Assignments**: Browse all available assignments on the dashboard
3. **Check Balance**: Your credit balance is displayed in the header
4. **Unlock Assignment**:
   - Click "Unlock Assignment" on any locked assignment
   - Choose unlock method:
     - **Credits**: Pay with available credits
     - **Documents**: Upload 3 PDF/DOC files
5. **Buy Credits**:
   - Click "Buy Credits" in the header
   - Select a credit package
   - Choose payment method (eSewa or Khalti)
   - Fill in mock payment details
   - Click "Complete Payment" to simulate successful payment

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful gradients for different sections
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Card-based UI**: Clean card layouts for better organization
- **Visual Feedback**: Icons and badges for assignment status
- **Modal Dialogs**: Smooth dialogs for forms and actions
- **Color Coding**: 
  - Admin portal: Indigo/Purple theme
  - Student portal: Green/Blue theme
  - Locked assignments: Gray with lock icon
  - Unlocked assignments: Green with unlock icon

## 📋 Features in Detail

### Mock Data Management
- All data is stored in React Context (in-memory)
- Data persists during the session but resets on page refresh
- Initial mock data includes 3 sample assignments
- One demo student account with 50 credits

### State Management
The AppContext provides:
- User authentication state
- Assignments list
- Students list with credits and unlocked assignments
- CRUD operations for assignments
- Unlock operations (credits and documents)
- Payment simulation

### UI Components Used
- Button, Card, Input, Label, Textarea
- Dialog, Alert, Badge, Table
- RadioGroup, Progress, Separator
- All from shadcn/ui library

## 🔒 Important Notes

- **Frontend Only**: No backend server or database
- **No Real Authentication**: Login is simulated
- **No Real File Upload**: Files are only stored in component state
- **No Real Payment**: Payment gateway is UI simulation only
- **Session-based**: All data resets on page refresh

## 🛠️ Development

### Adding New Assignments (Mock Data)
Edit `/app/app/context/AppContext.js` and add to the initial assignments array:

```javascript
{
  id: '4',
  title: 'Your Assignment Title',
  description: 'Assignment description',
  subject: 'Subject Name',
  creditPrice: 10,
  fileUrl: 'filename.pdf'
}
```

### Adding New Students (Mock Data)
Edit `/app/app/context/AppContext.js` and add to the initial students array:

```javascript
{
  id: 's2',
  email: 'newstudent@test.com',
  password: 'password',
  name: 'Student Name',
  credits: 0,
  unlockedAssignments: []
}
```

## 🎯 Key Functionalities Implemented

✅ Admin login (mock)  
✅ Admin dashboard with assignment table  
✅ Create, Read, Update, Delete assignments  
✅ File upload UI for assignments  
✅ Student login and registration (mock)  
✅ Student dashboard with assignment cards  
✅ Locked/unlocked assignment states  
✅ Credit balance display  
✅ Two unlock methods (credits and documents)  
✅ 3-document upload validation  
✅ Payment simulation (eSewa & Khalti)  
✅ Credit purchase with package selection  
✅ Responsive design  
✅ Beautiful, modern UI  

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Color Scheme

- **Primary**: Indigo/Blue
- **Secondary**: Green
- **Success**: Green
- **Danger**: Red
- **Warning**: Yellow
- **Info**: Blue

## 📝 License

This is a demo project for educational purposes.

## 👨‍💻 Development Notes

- Built with Next.js App Router
- Uses React Server Components where possible
- Client components marked with 'use client'
- No API routes needed (frontend only)
- All state managed through React Context

## 🚀 Deployment

This application can be deployed to any platform that supports Next.js:
- Vercel (recommended)
- Netlify
- Railway
- Your own server

Simply run `yarn build` and `yarn start` for production.

---

**Note**: This is a UI simulation project. For production use, integrate with real backend APIs, database, and payment gateways.
