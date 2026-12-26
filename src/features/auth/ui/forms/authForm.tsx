import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

type LoginValues = {
  email: string;
  password: string;
};

interface LoginFormProps {
  onClose?: () => void;
}

export function LoginForm({ onClose }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ mode: "onChange" });

  async function onSubmit(data: LoginValues) {
    try {
      console.log(data);
    } catch (error) {
      const apiError = error as FetchBaseQueryError;
      let message = "Не вдалося увійти. Спробуйте ще раз.";

      if (apiError.status === 401) {
        message = "Неправильний email або пароль";
      } else if (apiError.status === "FETCH_ERROR" ||
                 apiError.status === "TIMEOUT_ERROR") {
        message = "Не вдалося з'єднатися із сервером";
      } else if (typeof apiError.status === "number" &&
                 apiError.status >= 500) {
        message = "Помилка сервера. Спробуйте пізніше";
      }

      setError("root", { message });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: "Введіть email",
          maxLength: {
            value: 254,
            message: "Email занадто довгий",
          },
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Некоректний email",
          },
        })}
      />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="password"
        placeholder="Пароль"
        {...register("password", {
          required: "Введіть пароль",
        })}
      />
      {errors.password && <p>{errors.password.message}</p>}

      {errors.root && <p>{errors.root.message}</p>}

      <button type="button" onClick={onClose}>
        СКАСУВАТИ
      </button>
      <button type="submit">УВІЙТИ</button>
    </form>
  );
}
