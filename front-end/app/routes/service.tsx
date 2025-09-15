import type { Route } from "./+types/service";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { bookAppointment, getService, isLoggedIn } from "~/service";

type Service = {
  id: number;
  name: string;
  specialization: string;
  email: string;
  address: string;
  phone: string;
  alternative_phone?: string;
  start_time: string;
  end_time: string;
};

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [services, setServices] = useState([]);
  const navigate  = useNavigate();

  useEffect(() => {
    getServices();
  }, []);

  async function getServices() {
    const res =  await getService();
    if(res.status === 200 && res.data) {
      setServices(res.data);
    }
  }
  const handleBook = async (service: Service) => {
    const isLogged = await isLoggedIn();
    if(!isLogged) {
      navigate('/login');
    }
    setSelectedService(service);
  };

  const confirmBooking = async () => {
    if (!appointmentDate || !appointmentTime) {
      toast.error("Please select date and time");
      return;
    }

    const appointment = await bookAppointment(selectedService?.id, {date: appointmentDate, time: appointmentTime});
    if(appointment.status !== 200) {
      toast.error("Failed booking an appointment");
      return;
    }
    toast.success(
      `Appointment booked for ${selectedService?.name} on ${appointmentDate} at ${appointmentTime}`
    );
    setSelectedService(null);
    setAppointmentDate("");
    setAppointmentTime("");
    navigate('/appointments');
  };

  return (
    <div className="min-h-screen bg-white text-black px-6 md:px-20 py-12">
      <h1 className="text-3xl font-bold text-center mb-10">Our Services</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="border rounded-xl shadow hover:shadow-lg transition bg-white p-6"
          >
            <h2 className="text-2xl font-bold">{service.name}</h2>
            <p className="text-gray-600">{service.specialization}</p>

            <div className="mt-4 space-y-1 text-sm text-gray-700">
              <p>
                <strong>Email:</strong> {service.email}
              </p>
              <p>
                <strong>Address:</strong> {service.address}
              </p>
              <p>
                <strong>Phone:</strong> {service.phone}
              </p>
              {service.alternative_phone && (
                <p>
                  <strong>Alt Phone:</strong> {service.alternative_phone}
                </p>
              )}
              <p>
                <strong>Working Hours:</strong> {service.start_time} -{" "}
                {service.end_time}
              </p>
            </div>

            <button
              onClick={() => handleBook(service)}
              className="mt-6 px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-[90%] md:w-[400px]">
            <h2 className="text-xl font-bold mb-4">
              Book Appointment for {selectedService.name}
            </h2>

            <label className="block mb-2 text-sm font-medium">Select Date</label>
            <input
              type="date"
              className="w-full p-2 border rounded mb-4 apperance-auto"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
            />

            <label className="block mb-2 text-sm font-medium">Select Time</label>
            <input
              type="time"
              className="w-full p-2 border rounded mb-4"
              value={appointmentTime}
              onChange={(e) => setAppointmentTime(e.target.value)}
            />

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
