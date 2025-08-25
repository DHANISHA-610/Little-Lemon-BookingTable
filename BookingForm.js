// BookingForm.js
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const BookingForm = () => {
  const validationSchema = Yup.object({
    fullName: Yup.string().required('Full name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    date: Yup.date().required('Date is required'),
    time: Yup.string().required('Time is required'),
    guests: Yup.number().min(1).max(10).required('Guests required'),
    occasion: Yup.string().required('Please select an occasion'),
  });

  const handleSubmit = (values, actions) => {
    alert("Booking Successful!");
    console.log(values);
    actions.resetForm();
  };

  return (
    <div className="booking-wrapper">
      <h1 className="restaurant-title">🍋 Little Lemon</h1>

      <div className="booking-container">
        <h2>Reserve a Table</h2>
        <Formik
          initialValues={{
            fullName: '',
            email: '',
            date: '',
            time: '',
            guests: 1,
            occasion: '',
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form aria-label="Reservation Form">
            <label htmlFor="fullName">Full Name</label>
            <Field id="fullName" name="fullName" aria-required="true" />
            <ErrorMessage name="fullName" component="div" className="error" />

            <label htmlFor="email">Email</label>
            <Field id="email" name="email" type="email" aria-required="true" />
            <ErrorMessage name="email" component="div" className="error" />

            <label htmlFor="date">Date</label>
            <Field id="date" name="date" type="date" aria-required="true" />
            <ErrorMessage name="date" component="div" className="error" />

            <label htmlFor="time">Time</label>
            <Field id="time" name="time" as="select" aria-required="true">
              <option value="">Select a time</option>
              <option value="18:00">6:00 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="20:00">8:00 PM</option>
            </Field>
            <ErrorMessage name="time" component="div" className="error" />

            <label htmlFor="guests">Number of Guests</label>
            <Field id="guests" name="guests" type="number" min="1" max="10" aria-required="true" />
            <ErrorMessage name="guests" component="div" className="error" />

            <label htmlFor="occasion">Occasion</label>
            <Field id="occasion" name="occasion" as="select" aria-required="true">
              <option value="">Select</option>
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Other">Other</option>
            </Field>
            <ErrorMessage name="occasion" component="div" className="error" />

            <button type="submit">Book Now</button>
          </Form>
        </Formik>
      </div>

      <footer className="footer-message">
        <p>Thank you! Visit again.</p>
      </footer>
    </div>
  );
};

export default BookingForm;

