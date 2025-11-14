import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts";
import mockAuthService from "../services/authService";

export default function AuthForm({ type }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (type === "register") {
        const result = await mockAuthService.register(formData);
        alert(result.message);
        navigate("/login");
      } else {
        const result = await mockAuthService.login({
          username: formData.username,
          password: formData.password
        });

        login(result.token);

        if (result.user.role === "ADMIN") {
          alert("Đăng nhập thành công! Chào mừng Admin!");
          navigate("/admin");
        } else {
          alert("Đăng nhập thành công!");
          navigate("/account");
        }
      }
    } catch (err) {
      setError(err.message || "Có lỗi xảy ra");
      console.error("Auth error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-116px)] py-12 px-4 bg-gray-50">
      <form className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg" onSubmit={handleSubmit}>
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          {type === "register" ? "Đăng Ký" : "Đăng Nhập"}
        </h2>
        
        {error && (
          <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 mb-4">
            {error}
          </div>
        )}

        {type === "register" && (
          <>
            <div className="mb-4">
              <input
                type="text"
                name="username"
                placeholder="Tên đăng nhập"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
                disabled={loading}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm transition-all duration-300 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1)] focus:-translate-y-px hover:border-gray-400 hover:shadow-sm"
              />
              <small className="block mt-1 text-xs text-gray-500">Tối thiểu 3 ký tự</small>
            </div>
            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm transition-all duration-300 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1)] focus:-translate-y-px hover:border-gray-400 hover:shadow-sm"
              />
            </div>
          </>
        )}

        {type === "login" && (
          <div className="mb-4">
            <input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              value={formData.username}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm transition-all duration-300 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1)] focus:-translate-y-px hover:border-gray-400 hover:shadow-sm"
            />
          </div>
        )}

        <div className="mb-6">
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            disabled={loading}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm transition-all duration-300 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1)] focus:-translate-y-px hover:border-gray-400 hover:shadow-sm"
          />
          <small className="block mt-1 text-xs text-gray-500">Tối thiểu 6 ký tự</small>
        </div>

        <button 
          type="submit" 
          disabled={loading} 
          className="w-full py-3 bg-primary text-white text-base font-bold rounded-lg border-none cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          {loading ? "Đang xử lý..." : (type === "register" ? "Đăng Ký" : "Đăng Nhập")}
        </button>

        {type === "login" && (
          <p className="text-center mt-4 text-sm">
            <Link to="/forgot-password" className="text-primary font-medium hover:underline">
              Quên mật khẩu?
            </Link>
          </p>
        )}

        <p className="text-center mt-4 text-sm text-gray-600">
          {type === "register" ? (
            <>
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-primary font-semibold hover:underline">
                Đăng nhập
              </Link>
            </>
          ) : (
            <>
              Chưa có tài khoản?{' '}
              <Link to="/register" className="text-primary font-semibold hover:underline">
                Đăng ký
              </Link>
            </>
          )}
        </p>

        {type === "login" && (
          <div className="mt-6 pt-6 border-t border-gray-200 bg-gray-50 -mx-8 -mb-8 px-8 pb-8 rounded-b-xl">
            <p className="text-xs text-gray-600 font-semibold mb-2">Tài khoản test:</p>
            <small className="block text-xs text-gray-600 mb-1">
              👤 User: <strong className="text-gray-900">user</strong> / <strong className="text-gray-900">123456</strong>
            </small>
            <small className="block text-xs text-gray-600">
              👨‍💼 Admin: <strong className="text-gray-900">admin</strong> / <strong className="text-gray-900">abc123!@#</strong>
            </small>
          </div>
        )}
      </form>
    </div>
  );
}
