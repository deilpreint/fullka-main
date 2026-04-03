import { useState } from "react";

export default function RegisterPage() { const [form, setForm] = useState({ email: "", password: "", confirmPassword: "", });

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { const { name, value } = e.target; setForm((prev) => ({ ...prev, [name]: value })); };

const handleSubmit = (e: React.FormEvent) => { e.preventDefault();

if (form.password !== form.confirmPassword) {
  alert("Пароли не совпадают");
  return;
}

console.log("Данные формы:", form);
alert("Регистрация отправлена");

};

return ( <div style={styles.container}> <form onSubmit={handleSubmit} style={styles.form}> <h2>Регистрация</h2>

<input
      type="email"
      name="email"
      placeholder="Email"
      value={form.email}
      onChange={handleChange}
      required
    />

    <input
      type="password"
      name="password"
      placeholder="Пароль"
      value={form.password}
      onChange={handleChange}
      required
    />

    <input
      type="password"
      name="confirmPassword"
      placeholder="Повторите пароль"
      value={form.confirmPassword}
      onChange={handleChange}
      required
    />

    <button type="submit">Зарегистрироваться</button>
  </form>
</div>

); }

const styles: Record<string, React.CSSProperties> = { container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", }, form: { display: "flex", flexDirection: "column", gap: "10px", width: "300px", }, };