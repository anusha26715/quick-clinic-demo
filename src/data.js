// Mock data for doctors and appointments

export const doctors = [
  {
    id: 1,
    name: "Dr. Ayesha Khan",
    specialization: "Cardiologist",
    profileImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    availability: "Available Today",
    schedule: [
      { day: "Monday", time: "10:00 AM - 2:00 PM" },
      { day: "Wednesday", time: "12:00 PM - 4:00 PM" },
      { day: "Friday", time: "9:00 AM - 1:00 PM" }
    ],
    bio: "Experienced cardiologist with 10+ years in patient care."
  },
  {
    id: 2,
    name: "Dr. Ravi Patel",
    specialization: "Dermatologist",
    profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
    availability: "Fully Booked",
    schedule: [
      { day: "Tuesday", time: "11:00 AM - 3:00 PM" },
      { day: "Thursday", time: "1:00 PM - 5:00 PM" }
    ],
    bio: "Specialist in skin care and cosmetic treatments."
  },
  {
    id: 3,
    name: "Dr. Meera Singh",
    specialization: "Pediatrician",
    profileImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop&crop=face",
    availability: "On Leave",
    schedule: [
      { day: "Monday", time: "2:00 PM - 6:00 PM" },
      { day: "Friday", time: "10:00 AM - 2:00 PM" }
    ],
    bio: "Caring pediatrician focused on child health and wellness."
  }
];

export const appointments = [];