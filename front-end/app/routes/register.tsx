import type { Route } from "./+types/register";
import { isLoggedIn, signup } from "~/service";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

interface FormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: "user" | "service-provider";
  shop_name?: string;
  specialization?: string;
  address?: string;
  alternative_phone?: string;
  start_time?: string;
  end_time?: string;
}

export default function Signup() {
  useEffect(() => {
    isLoggedIn().then((res) => {
      if(res === true){
        navigate('/');
      }
    });
  }, []);
  const navigate = useNavigate();

  const [role, setRole] = useState<"user" | "service-provider">("user");
  const initalFormData = {
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
  }
  const [formData, setFormData] = useState<FormData | any>(initalFormData);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const startTimes = ["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM"];
  const endTimes = [
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
    "10:00 PM", "11:00 PM",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = "Phone must be 10 digits";

    if (role === "service-provider") {
      if (!formData.shop_name) newErrors.shop_name = "Shop name is required";
      if (!formData.specialization) newErrors.specialization = "Specialization is required";
      if (!formData.address) newErrors.address = "Address is required";
      if (!formData.start_time) newErrors.start_time = "Start time is required";
      if (!formData.end_time) newErrors.end_time = "End time is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const res = await signup(formData);
    if(res.status === 201) {
        setErrors({});
        setFormData(initalFormData);

        navigate('/login');
    }

    console.log("Signup Data:", formData);
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full text-black"
    style={{
      backgroundImage: `url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundSize: 'cover',
      minHeight: `calc(100vh - 4rem)`
    }}
    >
      <form
        className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full p-2 mb-1 border rounded"
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 mb-1 border rounded mt-4"
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-2 mb-1 border rounded mt-4"
          onChange={handleChange}
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="w-full p-2 mb-1 border rounded mt-4"
          onChange={handleChange}
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

        <select
          name="role"
          value={role}
          onChange={(e) => {
            const value = e.target.value as "user" | "service-provider";
            setRole(value);
            setFormData({ ...formData, role: value });
          }}
          className="w-full p-2 mb-3 border rounded mt-4"
        >
          <option value="user">Normal User</option>
          <option value="service-provider">Service Provider</option>
        </select>

        {role === "service-provider" && (
          <>
            <input
              type="text"
              name="shop_name"
              placeholder="Shop Name"
              className="w-full p-2 mb-1 border rounded mt-4"
              onChange={handleChange}
            />
            {errors.shop_name && <p className="text-red-500 text-sm">{errors.shop_name}</p>}

            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              className="w-full p-2 mb-1 border rounded mt-4"
              onChange={handleChange}
            />
            {errors.specialization && <p className="text-red-500 text-sm">{errors.specialization}</p>}

            <input
              type="text"
              name="address"
              placeholder="Address"
              className="w-full p-2 mb-1 border rounded mt-4"
              onChange={handleChange}
            />
            {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

            <input
              type="text"
              name="alternative_phone"
              placeholder="Alternative Phone"
              className="w-full p-2 mb-3 border rounded mt-4"
              onChange={handleChange}
            />

            <div className="flex gap-2 mb-3">
              <select
                name="start_time"
                className="w-1/2 p-2 border rounded mt-4"
                onChange={handleChange}
                defaultValue=""
              >
                <option value="" disabled>
                  Start Time
                </option>
                {startTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
              <select
                name="end_time"
                className="w-1/2 p-2 border rounded mt-4"
                onChange={handleChange}
                defaultValue=""
              >
                <option value="" disabled>
                  End Time
                </option>
                {endTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            {errors.start_time && <p className="text-red-500 text-sm">{errors.start_time}</p>}
            {errors.end_time && <p className="text-red-500 text-sm">{errors.end_time}</p>}
          </>
        )}

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 mt-2"
      >
        Signup
      </button>

      </form>
    </div>
  );
}
