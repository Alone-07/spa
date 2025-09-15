import { isLoggedIn, login, setAuthToken } from "~/service";
import type { Route } from "./+types/login";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useAuth } from "~/AuthContext";

interface LoginData {
  email: string;
  password: string;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Login() {
  const navigate = useNavigate();
  const {authLogin} = useAuth();

  useEffect(() => {
    isLoggedIn().then((res) => {
      if(res === true){
        navigate('/');
      }
    });
  }, []);

  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Login Data:", formData);

    const res = await login(formData);
    if(res.status === 200 && res.data) {
      setAuthToken(res.data.access_token);
      setFormData({email: '', password: ''});
      authLogin(true);
      toast.success('Logged in successfully');

      setTimeout(() => {
        toast.dismiss();
        navigate('/');
      }, 700);
    }else {
      toast.error('Login failed');
    }

  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full text-black"
    style={{
      backgroundImage: `url('https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1136&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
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
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 mb-1 border rounded"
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

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 mt-2"
      >
        Login
      </button>

      </form>
    </div>
  );
}
