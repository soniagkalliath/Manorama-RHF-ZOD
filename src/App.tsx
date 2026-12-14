
import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  employeeSchema,
  type EmployeeFormData,
} from "./employeeSchema";

import "./App.css";

function App() {

  const [submittedData, setSubmittedData] =
    useState<EmployeeFormData | null>(null);

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),

    mode: "onTouched",

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      age: undefined,
      department: "",
      password: "",
    },
  });

  // Called only when validation succeeds
  const onSubmit = async (data: EmployeeFormData) => {

    console.log("Employee Data:", data);

    setSubmittedData(data);
  };

  // Reset form
  const handleReset = () => {
    reset();
    setSubmittedData(null);
  };

  return (
    <div className="container">

      <div className="form-card">

        <h1>Employee Registration</h1>

        <p className="subtitle">
          Register a new employee
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >

          {/* First Name */}
          <div className="form-group">

            <label>First Name</label>

            <input
              type="text"
              placeholder="Enter first name"
              {...register("firstName")}
              className={errors.firstName ? "error-input" : ""}
            />

            {errors.firstName && (
              <p className="error-message">
                {errors.firstName.message}
              </p>
            )}

          </div>

          {/* Last Name */}
          <div className="form-group">

            <label>Last Name</label>

            <input
              type="text"
              placeholder="Enter last name"
              {...register("lastName")}
              className={errors.lastName ? "error-input" : ""}
            />

            {errors.lastName && (
              <p className="error-message">
                {errors.lastName.message}
              </p>
            )}

          </div>

          {/* Email */}
          <div className="form-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter email"
              {...register("email")}
              className={errors.email ? "error-input" : ""}
            />

            {errors.email && (
              <p className="error-message">
                {errors.email.message}
              </p>
            )}

          </div>

          {/* Phone */}
          <div className="form-group">

            <label>Phone</label>

            <input
              type="text"
              placeholder="Enter 10 digit phone number"
              {...register("phone")}
              className={errors.phone ? "error-input" : ""}
            />

            {errors.phone && (
              <p className="error-message">
                {errors.phone.message}
              </p>
            )}

          </div>

          {/* Age */}
          <div className="form-group">

            <label>Age</label>

            <input
              type="number"
              placeholder="Enter age"
              {...register("age", {
                valueAsNumber: true,
              })}
              className={errors.age ? "error-input" : ""}
            />

            {errors.age && (
              <p className="error-message">
                {errors.age.message}
              </p>
            )}

          </div>

          {/* Department */}
          <div className="form-group">

            <label>Department</label>

            <select
              {...register("department")}
              className={errors.department ? "error-input" : ""}
            >
              <option value="">Select department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
            </select>

            {errors.department && (
              <p className="error-message">
                {errors.department.message}
              </p>
            )}

          </div>

          {/* Password */}
          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              {...register("password")}
              className={errors.password ? "error-input" : ""}
            />

            {errors.password && (
              <p className="error-message">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Buttons */}
          <div className="button-group">

            <button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Register"}
            </button>

            <button
              type="button"
              className="reset-button"
              onClick={handleReset}
            >
              Reset
            </button>

          </div>

        </form>

        {/* Successful Submission */}
        {submittedData && (
          <div className="success-box">

            <h3>Employee Registered Successfully!</h3>

            <pre>
              {JSON.stringify(submittedData, null, 2)}
            </pre>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;
