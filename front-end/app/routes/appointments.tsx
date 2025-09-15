import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { acceptAppointment, getAppointments, rejectAppointment } from "~/service";

type Appointment = {
  id: number;
  customer: string;
  service: string;
  date: string;
  time: string;
  status: "pending" | "accepted" | "rejected";
};

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState<"received" | "sent">("sent");
  const [role, setRole] = useState<string | null>(null);
  const [appointments, setAppointments] = useState({sent: [], received: []});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
    if (storedRole !== "service-provider") {
      setActiveTab("sent");
    }
    
    getAppointments().then((res) => {
        if(res.status === 200 && res.data) {
            const {sent, received} = res.data;
            setAppointments({sent, received});
        }
    });

  }, []);

  const accept_appointment = async (id: any) => {
    setIsLoading(true);
    const res = await acceptAppointment(id);

    if(res.status === 200) {
        toast.success('Appointment accepted');
        getAppointments().then((res) => {
            if(res.status === 200 && res.data) {
                const {sent, received} = res.data;
                setAppointments({sent, received});
            }
        });
    }else {
        toast.error('Failed accepting appointment');
    }
    setIsLoading(false);
  }

  const reject_appointment = async (id: any) => {
    setIsLoading(true);
    const res = await rejectAppointment(id);

    if(res.status === 200) {
        toast.success('Appointment rejected');
        getAppointments().then((res) => {
            if(res.status === 200 && res.data) {
                const {sent, received} = res.data;
                setAppointments({sent, received});
            }
        });
    }else {
        toast.error('Failed rejecting appointment');
    }
    setIsLoading(false);
  }

  const renderAppointments = (tab:string, appointments: Appointment[]) => (
    <div className="space-y-4">
      {appointments.map((appt) => (
        <div key={appt.id} className="p-4 border rounded shadow">
          <p>
            <strong>Service:</strong> {appt.service}
          </p>
          <p>
            <strong>Customer:</strong> {appt.customer}
          </p>
          <p>
            <strong>Date:</strong> {appt.date} at {appt.time}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={
                appt.status === "accepted"
                  ? "text-green-600"
                  : appt.status === "rejected"
                  ? "text-red-600"
                  : "text-yellow-600"
              }
            >
              {appt.status}
            </span>
          </p>
          {tab === 'received' && appt.status === 'pending' &&
            <div className="flex space-x-4 mt-4">
                <button
                    onClick={() => accept_appointment(appt.id)}
                    disabled={isLoading}
                    className={`px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50`}
                >
                    Accept
                </button>

                <button
                    onClick={() => reject_appointment(appt.id)}
                    disabled={isLoading}
                    className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50`}
                >
                    Reject
                </button>
            </div> 
          }
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen px-6 md:px-20 py-12 bg-white text-black">
      <h1 className="text-3xl font-bold mb-6">Appointments</h1>

      {/* Tabs (only for shop owners) */}
      {role === "service-provider" && (
        <div className="flex space-x-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab("received")}
            className={`px-4 py-2 ${
              activeTab === "received" ? "border-b-2 border-black font-bold" : ""
            }`}
          >
            Received
          </button>
          <button
            onClick={() => setActiveTab("sent")}
            className={`px-4 py-2 ${
              activeTab === "sent" ? "border-b-2 border-black font-bold" : ""
            }`}
          >
            Sent
          </button>
        </div>
      )}

      {/* Show only Sent for normal users */}
      {role !== "service-provider" && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold">Your Appointments</h2>
        </div>
      )}

      {activeTab === "received" && role === "service-provider"
        ? renderAppointments('received', appointments.received)
        : renderAppointments('sent', appointments.sent)}
    </div>
  );
}
