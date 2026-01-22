# Component Documentation

## Navbar Component

**Location**: `src/app/components/navbar/`

### Purpose
Main navigation component that appears on every page.

### Features
- Fixed navigation bar with gradient background
- Mobile-responsive hamburger menu
- Links to all major sections
- Active route highlighting
- Smooth animations

### Properties
```typescript
isMenuOpen: boolean = false;
```

### Methods
- `toggleMenu()` - Toggle mobile menu visibility
- `closeMenu()` - Close mobile menu

### Styling
- Colors: Purple gradient (#667eea to #764ba2)
- Mobile breakpoint: 768px
- Sticky positioning

---

## Home Component

**Location**: `src/app/components/home/`

### Purpose
Landing page with features overview and call-to-action buttons.

### Sections
1. **Hero Section** - Welcome message and CTAs
2. **Features Section** - Highlights with icons
3. **How It Works** - Step-by-step process
4. **Contact Section** - Final CTA

### Content
- 6 feature cards
- 4-step process guide
- Responsive grid layout

---

## Doctor List Component

**Location**: `src/app/components/doctor-list/`

### Purpose
Display all doctors with filtering capabilities.

### Features
- Grid layout of doctor cards
- Filter by specialization
- Display comprehensive doctor information
- Responsive design

### Data Binding
```typescript
doctors: Doctor[] = [];
filteredDoctors: Doctor[] = [];
specializations: string[] = [];
selectedSpecialization: string = '';
```

### Methods
- `ngOnInit()` - Load doctors from service
- `extractSpecializations()` - Get unique specializations
- `filterBySpecialization()` - Apply filter
- `clearFilter()` - Reset filter

### Card Display
- Doctor avatar (first letter of name)
- Name and specialization
- Email, phone, consultation fee
- Availability days
- Bio/description
- Book appointment button

---

## Appointment Form Component

**Location**: `src/app/components/appointment-form/`

### Purpose
Enable patients to book appointments with doctors.

### Features
- Form validation
- Patient and doctor selection
- Date/time picker
- Appointment reason textarea
- Optional notes field
- Success/error messaging

### Form Data
```typescript
formData = {
  patientId: '';
  doctorId: '';
  appointmentDate: '';
  appointmentTime: '';
  reason: '';
  notes: '';
};
```

### Validation Rules
- Patient must be selected
- Doctor must be selected
- Date must be provided
- Time must be provided
- Reason is required (non-empty)

### Methods
- `submitForm()` - Validate and submit
- `resetForm()` - Clear form fields
- `getMinDate()` - Set minimum date to today

### User Feedback
- Success message on booking
- Error messages for validation
- Auto-hide success message after 3 seconds

---

## Patient Dashboard Component

**Location**: `src/app/components/patient-dashboard/`

### Purpose
Display patient information and appointment management.

### Layout
- **Left Sidebar** - Patient selector (sticky)
- **Main Content** - Patient info and appointments

### Features
- Select patient from list
- View patient details
- Upcoming appointments list
- Completed appointments list
- Cancel appointment functionality

### Data
```typescript
selectedPatient: Patient | null;
upcomingAppointments: AppointmentWithDetails[];
completedAppointments: AppointmentWithDetails[];
```

### Patient Details Displayed
- Name, email, phone
- Date of birth, gender
- Blood group
- Medical history

### Appointment Details
- Date and time
- Doctor information
- Appointment reason
- Appointment status
- Doctor's notes
- Cancel button (for upcoming only)

### Status Styling
- Scheduled: Blue badge
- Completed: Green badge
- Cancelled: Red badge

---

## Doctor Dashboard Component

**Location**: `src/app/components/doctor-dashboard/`

### Purpose
Enable doctors to manage their appointments.

### Layout
- **Left Sidebar** - Doctor selector (sticky)
- **Main Content** - Doctor info, stats, and appointments

### Features
- Select doctor from list
- View doctor details
- Statistics cards (Total, Pending, Completed)
- Pending appointments management
- Completed appointment history

### Statistics
- Total appointments count
- Pending appointments count
- Completed/cancelled appointments count

### Pending Appointments
- Full patient information
- Appointment details
- Approve button (mark as completed)
- Cancel button

### Completed Appointments
- Read-only display
- Historical record
- Full appointment details

### Methods
- `selectDoctor(doctor)` - Load selected doctor
- `loadDoctorAppointments()` - Fetch doctor's appointments
- `categorizeAppointments()` - Split by status
- `approveAppointment(id)` - Mark as completed
- `cancelAppointment(id)` - Cancel appointment

---

## Data Models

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

class DoctorClass implements Doctor {
  // Implementation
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

class PatientClass implements Patient {
  // Implementation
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

class AppointmentClass implements Appointment {
  // Implementation
}
```

---

## Service Architecture

### Doctor Service
- Manages doctor data
- Provides filtering by specialization
- CRUD operations
- Uses BehaviorSubject for state

### Patient Service
- Manages patient data
- Search functionality
- CRUD operations
- Uses BehaviorSubject for state

### Appointment Service
- Manages appointment data
- Filter by patient or doctor
- Status management
- CRUD operations
- Uses BehaviorSubject for state

---

## Styling Standards

### Color Scheme
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Success: `#28a745` (Green)
- Error: `#dc3545` (Red)
- Warning: `#ffc107` (Yellow)
- Info: `#17a2b8` (Teal)

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Component Structure
- Component file: `.component.ts`
- Template file: `.component.html`
- Style file: `.component.css`

---

## Common Patterns Used

### Observable Subscription
```typescript
this.service.getData().subscribe(data => {
  this.data = data;
});
```

### Two-Way Binding
```html
<input [(ngModel)]="formData.fieldName" />
```

### Conditional Rendering
```html
<div *ngIf="condition">Content</div>
```

### List Rendering
```html
<div *ngFor="let item of items">{{ item.name }}</div>
```

### Event Handling
```html
<button (click)="handleClick()">Click Me</button>
```

### Route Navigation
```html
<a [routerLink]="'/path'">Link</a>
```

---

## Performance Considerations

- Components are standalone (no module overhead)
- OnPush change detection can be added
- Mock data prevents API latency
- Responsive images for mobile
- Minimal animations for performance
- CSS Grid for efficient layouts

---

## Testing Guidelines

### Unit Tests
```typescript
describe('ComponentName', () => {
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### E2E Tests
- Test user workflows
- Verify navigation
- Test form submissions
- Validate data display

---

## Accessibility Features

- Semantic HTML structure
- ARIA labels for icons
- Keyboard navigation support
- Color contrast compliance
- Form labels for all inputs
- Alt text for images

---

## Future Enhancements

- Add animations with Angular animations
- Implement virtual scrolling for large lists
- Add lazy loading for images
- Implement PWA features
- Add dark mode support
- Implement keyboard shortcuts
