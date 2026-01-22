# Hospital Appointment and Patient Management System

A comprehensive, full-featured Hospital Appointment and Patient Management System built with **Angular 17** and **TypeScript**. This application enables patients to book appointments, manage their medical records, and allows doctors to approve and manage appointments.

## 🎯 Features

## 🚀 Live Demo

👉 [View Live Project](https://irene-ajay.github.io/Medicore_Hospital_Management_System/)

### Patient Management
- **View Doctors**: Browse all doctors organized by specialization
- **Filter Doctors**: Search and filter doctors by medical specialty
- **Book Appointments**: Schedule appointments with preferred doctors
- **Patient Dashboard**: View upcoming and completed appointments
- **Medical Records**: Track medical history and personal health information
- **Appointment Tracking**: Monitor appointment status in real-time

### Doctor Management
- **Doctor Profiles**: Detailed information about each doctor
- **Specialization**: Multiple medical specializations available
- **Schedule Management**: Doctors can view their appointment schedules
- **Appointment Management**: Approve or cancel appointments
- **Doctor Dashboard**: Statistical overview of appointments and patient management
- **Availability**: Display availability for different days of the week

### Core Features
- **TypeScript**: Full type safety with interfaces and classes
- **Responsive Design**: Mobile-friendly user interface
- **Real-time Updates**: Observable-based state management
- **Service Architecture**: Clean separation of concerns with services
- **Standalone Components**: Modern Angular component architecture
- **Routing**: Complete client-side routing with navigation

## 🏗️ Project Structure

```
hospital-management/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/                 # Navigation component
│   │   │   ├── home/                   # Home/landing page
│   │   │   ├── doctor-list/            # Doctor browsing component
│   │   │   ├── appointment-form/       # Appointment booking form
│   │   │   ├── patient-dashboard/      # Patient's appointment view
│   │   │   └── doctor-dashboard/       # Doctor's appointment management
│   │   ├── models/
│   │   │   ├── doctor.model.ts         # Doctor interface & class
│   │   │   ├── patient.model.ts        # Patient interface & class
│   │   │   └── appointment.model.ts    # Appointment interface & class
│   │   ├── services/
│   │   │   ├── doctor.service.ts       # Doctor data management
│   │   │   ├── patient.service.ts      # Patient data management
│   │   │   └── appointment.service.ts  # Appointment data management
│   │   ├── app.routes.ts               # Application routing
│   │   ├── app.ts                      # Root component
│   │   ├── app.html                    # Root template
│   │   └── app.css                     # Root styles
│   ├── styles.css                      # Global styles
│   └── main.ts                         # Application entry point
├── angular.json                        # Angular CLI configuration
├── tsconfig.json                       # TypeScript configuration
└── package.json                        # Dependencies
```

## 🧠 Data Models

### Doctor Model
```typescript
interface Doctor {
  id: number;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  availability: string[];
  bio: string;
  consultationFee: number;
}
```

### Patient Model
```typescript
interface Patient {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  medicalHistory: string;
}
```

### Appointment Model
```typescript
interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes: string;
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v17 or higher)

### Installation

1. **Navigate to the project directory**
   ```bash
   cd hospital-management
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   ng serve --open
   ```
   The application will automatically open in your default browser at `http://localhost:4200/`

### Running the Application

**Development Server**
```bash
ng serve
```
Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

**Production Build**
```bash
ng build --configuration production
```
The build artifacts will be stored in the `dist/` directory.

## 📱 Application Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with features overview |
| `/doctors` | Doctor List | Browse all doctors with filtering |
| `/appointment` | Appointment Form | Book a new appointment |
| `/patient-dashboard` | Patient Dashboard | View patient's appointments |
| `/doctor-dashboard` | Doctor Dashboard | Manage doctor's appointments |

## 🎨 UI Components

### Navbar
- Top navigation with links to all main pages
- Responsive mobile menu
- Logo and branding

### Doctor List
- Grid layout of doctor cards
- Filter by specialization
- Display doctor details (name, email, phone, consultation fee)
- Book appointment button

### Appointment Form
- Form validation
- Doctor and patient selection
- Date/time picker
- Reason for appointment
- Additional notes field
- Success/error messages

### Patient Dashboard
- Patient selector
- Patient information display
- Two-column layout: Upcoming and Completed appointments
- Cancel appointment functionality
- Appointment details view

### Doctor Dashboard
- Doctor selector
- Doctor information display
- Statistics cards (Total, Pending, Completed)
- Pending appointments management
- Approve/Cancel appointment actions
- Completed appointment history

## 🔧 Services Architecture

### Doctor Service
- `getDoctors()` - Get all doctors
- `getDoctorById(id)` - Get specific doctor
- `addDoctor(doctor)` - Add new doctor
- `updateDoctor(doctor)` - Update doctor info
- `deleteDoctor(id)` - Remove doctor
- `getDoctorsBySpecialization(spec)` - Filter doctors

### Patient Service
- `getPatients()` - Get all patients
- `getPatientById(id)` - Get specific patient
- `addPatient(patient)` - Register new patient
- `updatePatient(patient)` - Update patient info
- `deletePatient(id)` - Remove patient
- `searchPatients(query)` - Search patients

### Appointment Service
- `getAppointments()` - Get all appointments
- `getAppointmentById(id)` - Get specific appointment
- `getAppointmentsByPatient(patientId)` - Get patient's appointments
- `getAppointmentsByDoctor(doctorId)` - Get doctor's appointments
- `addAppointment(appointment)` - Book new appointment
- `updateAppointment(appointment)` - Update appointment
- `deleteAppointment(id)` - Cancel appointment
- `approveAppointment(id)` - Mark as completed
- `cancelAppointment(id)` - Cancel appointment

## 📊 Mock Data

The application includes pre-populated mock data for:
- **5 Doctors** with different specializations (Cardiology, Neurology, Orthopedics, Dermatology, General Medicine)
- **5 Patients** with complete medical information
- **5 Sample Appointments** with various statuses

All data is stored in memory using RxJS BehaviorSubjects and is reset when the application is refreshed.

## 🎨 Styling

- **Color Scheme**: Purple gradient theme (primary color: #667eea, secondary: #764ba2)
- **Responsive**: Mobile-first design approach
- **CSS Grid & Flexbox**: Modern layout techniques
- **Hover Effects**: Interactive UI elements
- **Material Design**: Clean, modern appearance

## 🔄 State Management

The application uses **RxJS Observables** with **BehaviorSubjects** for state management:
- Real-time data updates
- Subscribe/unsubscribe pattern
- Efficient change detection
- Reactive programming approach

## ✨ Key Features Implementation

### Standalone Components
All components are built as standalone Angular components, allowing:
- Self-contained component definitions
- Simplified dependency injection
- Direct control over imports

### TypeScript Interfaces & Classes
- Type-safe data models
- Implementation of interfaces using classes
- Encapsulation of data and methods

### Two-Way Data Binding
- `ngModel` for form inputs
- Dynamic class binding
- Conditional rendering with `*ngIf`

### Event Handling
- Click events for actions
- Form submissions
- Change detection triggers

### Directives
- `*ngIf` - Conditional rendering
- `*ngFor` - List rendering
- `[ngClass]` - Conditional styling
- `[routerLink]` - Navigation
- `(click)` - Click handling

## 🧪 Testing

To run tests:
```bash
ng test
```

To run end-to-end tests:
```bash
ng e2e
```

## 📦 Dependencies

- **Angular**: ^17.0.0
- **RxJS**: ^7.8.0
- **TypeScript**: ^5.0.0
- **Angular Material**: ^17.0.0 (for future enhancements)

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Integrate with backend API
- [ ] Add email notifications
- [ ] Implement appointment reminders
- [ ] Add prescription management
- [ ] Payment integration
- [ ] Ratings and reviews
- [ ] Video consultation support
- [ ] Appointment history export
- [ ] Advanced search and filtering

## 📝 Notes

- All data is currently stored in memory and will be reset on page refresh
- For production use, integrate with a backend API
- Consider adding authentication for secure patient data
- Implement database persistence for real-world application

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a comprehensive Angular learning project demonstrating:
- Component architecture
- Service-based data management
- TypeScript best practices
- Responsive web design
- Angular routing
- RxJS observables

---

**Happy Coding! 🚀**

For more information about Angular, visit: https://angular.dev

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
