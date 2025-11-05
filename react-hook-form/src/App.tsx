import React, { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import {zodResolver } from "@hookForm/resolvers/zod"
import {z} from "zod" 
import "./App.css";

type FormFields = {
  email: string;
  password: string;
  age: number;
};

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "example@gmail.com",
      password: "123",
      age: 123,
    }
  });
  console.log(errors, " ---");

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      await new Promise((resolve, reject) => setTimeout(reject, 1000));
      console.log(data, "submitted");
    } catch (error) {
      setError(
        "root",
        {
          message: "Email is already taken",
        },
        {
          shouldFocus: true
        }
      );
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("email", {
            required: "Email is required",
            validate: (value) => {
              console.log(value, "**");
              let count: number = 0;
              for (let i = 0; i < value.length; i++) {
                if (value[i] == "@") count++;
              }
              if (count != 2) {
                return "Atleast 2 @";
              }
              return true;
            },
          })}
          style={{ display: "block", marginBottom: "1rem" }}
          type="text"
          name="email"
          id=""
          placeholder="Email"
        />
        {errors.email && (
          <div style={{ color: "red" }}>{errors.email.message}</div>
        )}
        <input
          {...register("password", {
            required: "password is required",
            minLength: {
              value: 8,
              message: "password must have atleast 8 characters!",
            },
          })}
          style={{ display: "block", marginBottom: "1rem" }}
          type="password"
          name="password"
          id=""
          placeholder="password"
        />
        {errors.password && (
          <div style={{ color: "red" }}>{errors.password.message}</div>
        )}
        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Loading" : "Submit"}
        </button>
        {errors.root && <div style={{color: "red"}}>{errors.root.message}</div>}
      </form>
    </>
  );
}

export default App;
