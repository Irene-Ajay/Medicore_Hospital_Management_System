# Feature Guide and User Manual

## 🏠 Home Page

### What You'll See
- **Hero Section**: Welcome banner with calls-to-action
- **Features Section**: 6 key features with icons
- **How It Works**: 4-step process guide
- **Contact Section**: Final call-to-action

### Actions Available
- Browse doctors (button)
- Book appointment (button)

---

## 👨‍⚕️ Doctors Page (`/doctors`)

### Features
1. **Browse All Doctors**
   - View complete list of doctors in card format
   - Each card shows:
     - Doctor's name and avatar
     - Medical specialization
     - Email and phone contact
     - Consultation fee
     - Available days
     - Professional bio
     - Book appointment button

2. **Filter by Specialization**
   - Dropdown menu at the top
   - Options:
     - All Specializations (default)
     - Cardiology
     - Neurology
     - Orthopedics
     - Dermatology
     - General Medicine
   - Clear Filter button to reset

3. **Responsive Grid**
   - Desktop: 3 cards per row
   - Tablet: 2 cards per row
   - Mobile: 1 card per row

### How to Use
1. Visit `/doctors` from navigation
2. (Optional) Select a specialization from the dropdown
3. View filtered doctors
4. Click "Clear Filter" to see all doctors again
5. Click "Book Appointment" to schedule with a doctor

---

## 📅 Book Appointment Page (`/appointment`)

### Form Fields
1. **Select Patient** (Required)
   - Dropdown with list of all patients
   - Format: "Patient Name (ID: #)"

2. **Select Doctor** (Required)
   - Dropdown with list of all doctors
   - Format: "Doctor Name (Specialization) - $Fee"

3. **Appointment Date** (Required)
   - Date picker
   - Minimum date: Today
   - Future dates available

4. **Appointment Time** (Required)
   - Time picker
   - Format: HH:MM (24-hour)

5. **Reason for Appointment** (Required)
   - Text area
   - Describe the reason for visit

6. **Additional Notes** (Optional)
   - Text area
   - Any additional information for the doctor

### How to Use
1. Select a patient from the first dropdown
2. Select a doctor from the second dropdown
3. Pick an appointment date (today or later)
4. Select appointment time
5. Enter the reason for appointment
6. (Optional) Add any additional notes
7. Click "Book Appointment"
8. Success message confirms booking
9. Click "Clear Form" to reset for another appointment

### Validation
- Error message appears if:
  - Patient not selected
  - Doctor not selected
  - Date not provided
  - Time not provided
  - Reason is empty

---

## 📋 Patient Dashboard (`/patient-dashboard`)

### Left Sidebar - Patient Selector
- List of all patients
- Click any patient to view their details
- Selected patient is highlighted (purple)
- Shows: Patient name and ID

### Patient Information Card
- **Personal Details**
  - Name
  - Email
  - Phone
  - Date of Birth
  - Gender
  - Blood Group
  - Medical History

### Appointment Sections

#### Upcoming Appointments
- Shows all appointments with "Scheduled" status
- Each appointment card displays:
  - Date and time (as badge)
  - Doctor's name
  - Doctor's specialization
  - Appointment reason
  - Status badge (blue for Scheduled)
  - Doctor's notes
  - Cancel button

#### Completed Appointments
- Shows all "Completed" and "Cancelled" appointments
- Same information as upcoming (read-only)
- Shows historical appointment data

### How to Use
1. Visit `/patient-dashboard` from navigation
2. Click on a patient name in the left sidebar
3. View patient information
4. Check upcoming appointments section
5. View completed appointments section
6. (Optional) Cancel an upcoming appointment by clicking cancel button
7. Switch to different patient and repeat

---

## 👨‍💼 Doctor Dashboard (`/doctor-dashboard`)

### Left Sidebar - Doctor Selector
- List of all doctors
- Click any doctor to view their schedule
- Selected doctor is highlighted (purple)
- Shows: Doctor name and specialization

### Doctor Information Card
- **Professional Details**
  - Full name
  - Specialization
  - Email
  - Phone
  - Consultation fee
  - Available days

### Statistics Cards
Three cards showing:
1. **Total Appointments** - All appointments for this doctor
2. **Pending** - Appointments waiting for approval
3. **Completed** - Finished or cancelled appointments

### Appointment Management

#### Pending Appointments
- Shows all "Scheduled" appointments
- Each appointment card includes:
  - Date and time (as badge)
  - Status badge (blue for Scheduled)
  - **Patient Information**:
    - Patient name
    - Patient email
    - Patient phone
  - **Appointment Details**:
    - Reason for appointment
    - Doctor's notes
  - **Action Buttons**:
    - "Mark as Completed" (green) - Approve the appointment
    - "Cancel" (red) - Cancel the appointment

#### Completed/Cancelled Appointments
- Shows all finished or cancelled appointments
- Same information as pending (read-only)
- Shows historical appointment data
- Faded appearance to distinguish from active

### How to Use
1. Visit `/doctor-dashboard` from navigation
2. Click on a doctor name in the left sidebar
3. View doctor information
4. Review statistics cards
5. View pending appointments section
6. Click "Mark as Completed" to approve an appointment
7. Click "Cancel" to cancel an appointment (with confirmation)
8. View completed appointments section
9. Switch to different doctor and repeat

---

## 🔄 Workflow Examples

### Complete Patient Journey
1. **Browse Doctors**
   - Go to `/doctors`
   - Filter by desired specialization
   - Review doctor profiles

2. **Book Appointment**
   - Go to `/appointment`
   - Select yourself as patient
   - Choose your preferred doctor
   - Pick date and time
   - Explain your reason for visit
   - Click "Book Appointment"

3. **Monitor Appointment**
   - Go to `/patient-dashboard`
   - Select yourself
   - See your appointment in "Upcoming" section
   - Status: "Scheduled"
   - Wait for doctor to approve

4. **After Appointment**
   - When doctor approves, it moves to "Completed"
   - Still visible in your dashboard
   - Marks your visit complete

### Complete Doctor Workflow
1. **View Schedule**
   - Go to `/doctor-dashboard`
   - Select yourself as doctor

2. **See Pending Appointments**
   - View all waiting appointments
   - See patient information
   - Check appointment reason

3. **Manage Appointments**
   - Click "Mark as Completed" to approve
   - Or "Cancel" if unable to attend
   - Appointment status updates

4. **Track History**
   - View completed appointments
   - Maintain appointment history
   - Reference for patient records

---

## 💡 Tips & Tricks

### Doctors Page
- Use filters to find specialists quickly
- Check availability before booking
- Note consultation fees

### Appointment Booking
- Book appointments in advance
- Add detailed reason for better care
- Use notes for special requirements

### Patient Dashboard
- Switch between multiple patients
- Track all your appointments
- Reference past appointments

### Doctor Dashboard
- Review patient information before appointment
- Cancel conflicting appointments early
- Check appointment notes for special needs

---

## Data Reference

### Sample Doctors
1. **Dr. John Smith** - Cardiology - $100
2. **Dr. Sarah Johnson** - Neurology - $120
3. **Dr. Michael Brown** - Orthopedics - $110
4. **Dr. Emily Wilson** - Dermatology - $90
5. **Dr. Robert Davis** - General Medicine - $80

### Sample Patients
1. Alice Smith - O+ Blood
2. Bob Johnson - A+ Blood
3. Carol Davis - B+ Blood
4. David Miller - O- Blood
5. Emma Wilson - AB+ Blood

### Sample Appointments
- Various dates and statuses
- Mix of scheduled and completed
- Different specializations

---

## Navigation Guide

### Menu Items
From top navigation bar:
- **🏠 Home** - Landing page with overview
- **👨‍⚕️ Doctors** - Browse all doctors
- **📅 Book Appointment** - Create new appointment
- **📋 Patient Dashboard** - View patient appointments
- **📊 Doctor Dashboard** - Manage doctor appointments

### Shortcuts
- Click logo to return to home
- Use browser back button
- Click active menu item for refresh

---

## Troubleshooting

### Cannot See Patient's Appointment
- Ensure correct patient is selected
- Check "Completed" section if old appointment
- Try refreshing the page

### Cannot Find Specific Doctor
- Try different specialization filters
- Use exact name from dropdown
- Check all specializations option

### Form Shows Validation Error
- Ensure all required fields are filled
- Check date is not in the past
- Verify doctor and patient are selected

### Page Won't Load
- Clear browser cache
- Refresh the page (F5)
- Check browser console for errors

---

## Security & Privacy Notes

- All data is stored in browser memory
- Data resets on page refresh
- No data is saved to server
- For production, add:
  - User authentication
  - Secure backend storage
  - Encryption for sensitive data
  - Access control for records

---

## Best Practices

1. **For Patients**
   - Always provide accurate medical history
   - Book appointments with notice
   - Add detailed appointment reason
   - Keep track of your medical records

2. **For Doctors**
   - Review patient history before appointment
   - Update appointment notes
   - Approve appointments promptly
   - Cancel if unable to attend

3. **For Administrators**
   - Regularly backup data
   - Monitor system performance
   - Keep software updated
   - Review user feedback

---

**Enjoy using the Hospital Management System! 🏥**
