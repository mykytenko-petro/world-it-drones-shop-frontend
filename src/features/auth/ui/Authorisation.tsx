import { useState } from "react";
import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import styles from "./Auth.module.css";
import closeImg from "../../../assets/images/auth/close.png";
import eyeImg from "../../../assets/images/auth/eye.png";
import { useLoginMutation } from "../api/authApi";

interface AuthorisationProps {
  onClose?: () => void;
}

type LoginValues = {
  email: string;
  password: string;
};

export function Authorisation({ onClose }: AuthorisationProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ mode: "onChange" });

  const [loginUser, { isLoading }] = useLoginMutation();

  async function onSubmit(data: LoginValues) {
    try {
      await loginUser(data).unwrap();
      onClose?.();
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
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.background} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <div className={styles.title}>
            <span className={styles.activeTab}>Авторизація</span>
            <span> / </span>
            <span className={styles.noactiveTab}>Реєстрація</span>
          </div>
          <button type="button" className={styles.close} onClick={onClose}>
            <img src={closeImg} alt="Close" />
          </button>
        </div>

        <form className={styles.middle} noValidate onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.field}>
            <div className={styles.textauth}>Email</div>
            <input className={styles.input} id="email" type="email" placeholder="Введіть email"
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
          </div>

          <div className={styles.field}>
            <div className={styles.textauth}>Пароль</div>
            <div className={styles.passwordWrapper}>
              <input className={styles.input} id="password" type={showPassword ? "text" : "password"} placeholder="Введіть пароль"
                {...register("password", {
                  required: "Введіть пароль",
                })}
              />
              <button type="button" className={styles.eye} onClick={() => setShowPassword((prev) => !prev)}>
                <img src={eyeImg} alt="Toggle password" />
              </button>
            </div>
          </div>

          <a className={styles.forgotPass}>Забули пароль?</a>

          <div className={styles.errorsBlock}>
            {errors.email && (
              <p className={styles.errorText}>{errors.email.message}</p>
            )}
            {errors.password && (
              <p className={styles.errorText}>{errors.password.message}</p>
            )}
            {errors.root && (
              <p className={styles.errorText}>{errors.root.message}</p>
            )}
          </div>

          <div className={styles.buttons}>
            <button type="button" className={styles.cancel} onClick={onClose} disabled={isLoading}>
              СКАСУВАТИ
            </button>
            <button type="submit" className={styles.submit} disabled={isLoading}>
              {isLoading ? <span className={styles.spinner} /> : "УВІЙТИ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
