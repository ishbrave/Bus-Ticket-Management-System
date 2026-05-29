export function validateBus(form) {
  const errors = {};
  if (!form.PlateNumber?.trim()) errors.PlateNumber = 'Plate number is required';
  else if (form.PlateNumber.length > 20) errors.PlateNumber = 'Plate number must be at most 20 characters';

  if (!form.Model?.trim()) errors.Model = 'Model is required';
  else if (!/^[a-zA-Z0-9 ]+$/.test(form.Model)) errors.Model = 'Model can only contain letters, numbers and spaces';
  else if (form.Model.length > 50) errors.Model = 'Model must be at most 50 characters';

  if (!form.Capacity) errors.Capacity = 'Capacity is required';
  else if (isNaN(form.Capacity) || form.Capacity < 1 || form.Capacity > 100) errors.Capacity = 'Capacity must be between 1 and 100';

  if (!form.DriverName?.trim()) errors.DriverName = 'Driver name is required';
  else if (!/^[a-zA-Z\s]+$/.test(form.DriverName)) errors.DriverName = 'Driver name can only contain letters and spaces';
  else if (form.DriverName.trim().length < 3) errors.DriverName = 'Driver name must be at least 3 characters';
  else if (form.DriverName.length > 100) errors.DriverName = 'Driver name must be at most 100 characters';

  if (!form.DriverPhone?.trim()) errors.DriverPhone = 'Driver phone is required';

  return errors;
}

export function validateRoute(form) {
  const errors = {};
  if (!form.RouteCode?.trim()) errors.RouteCode = 'Route code is required';
  else if (!/^[A-Za-z0-9]+$/.test(form.RouteCode)) errors.RouteCode = 'Route code can only contain letters and numbers';
  else if (form.RouteCode.length > 20) errors.RouteCode = 'Route code must be at most 20 characters';

  if (!form.Departure?.trim()) errors.Departure = 'Departure is required';
  else if (!/^[a-zA-Z\s]+$/.test(form.Departure)) errors.Departure = 'Departure can only contain letters and spaces';
  else if (form.Departure.trim().length < 3) errors.Departure = 'Departure must be at least 3 characters';

  if (!form.Destination?.trim()) errors.Destination = 'Destination is required';
  else if (!/^[a-zA-Z\s]+$/.test(form.Destination)) errors.Destination = 'Destination can only contain letters and spaces';
  else if (form.Destination.trim().length < 3) errors.Destination = 'Destination must be at least 3 characters';
  else if (form.Destination.trim().toLowerCase() === form.Departure?.trim().toLowerCase()) errors.Destination = 'Destination must not equal Departure';

  if (!form.Distance) errors.Distance = 'Distance is required';
  else if (isNaN(form.Distance) || form.Distance < 1 || form.Distance > 9999) errors.Distance = 'Distance must be between 1 and 9999 km';

  if (!form.TicketPrice && form.TicketPrice !== 0) errors.TicketPrice = 'Ticket price is required';
  else if (isNaN(form.TicketPrice) || form.TicketPrice < 100) errors.TicketPrice = 'Ticket price must be at least 100 RWF';

  return errors;
}

export function validateTrip(form) {
  const errors = {};
  if (!form.TripDate) errors.TripDate = 'Trip date is required';

  if (!form.DepartureTime) errors.DepartureTime = 'Departure time is required';
  else if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(form.DepartureTime)) errors.DepartureTime = 'Time must be in HH:MM format';

  if (!form.bus) errors.bus = 'Bus is required';

  if (!form.route) errors.route = 'Route is required';

  return errors;
}

export function validatePassenger(form) {
  const errors = {};
  if (!form.FullName?.trim()) errors.FullName = 'Full name is required';
  else if (!/^[a-zA-Z\s]+$/.test(form.FullName)) errors.FullName = 'Full name can only contain letters and spaces';
  else if (form.FullName.trim().length < 3) errors.FullName = 'Full name must be at least 3 characters';
  else if (form.FullName.length > 100) errors.FullName = 'Full name must be at most 100 characters';

  if (!form.PhoneNumber?.trim()) errors.PhoneNumber = 'Phone number is required';

  return errors;
}

export function validateTicket(form) {
  const errors = {};
  if (!form.trip) errors.trip = 'Trip is required';

  if (!form.passenger) errors.passenger = 'Passenger is required';

  if (!form.SeatNumber && form.SeatNumber !== 0) errors.SeatNumber = 'Seat number is required';
  else if (isNaN(form.SeatNumber) || form.SeatNumber < 1) errors.SeatNumber = 'Seat number must be at least 1';

  if (!form.AmountPaid && form.AmountPaid !== 0) errors.AmountPaid = 'Amount paid is required';
  else if (isNaN(form.AmountPaid) || form.AmountPaid < 0) errors.AmountPaid = 'Amount paid must be non-negative';

  if (!form.PaymentDate) errors.PaymentDate = 'Payment date is required';

  if (!form.PaymentStatus) errors.PaymentStatus = 'Payment status is required';

  return errors;
}

export function validateLogin(form) {
  const errors = {};
  if (!form.username?.trim()) errors.username = 'Username is required';
  else if (/\s/.test(form.username)) errors.username = 'Username must not contain spaces';
  else if (form.username.trim().length < 3) errors.username = 'Username must be at least 3 characters';

  if (!form.password) errors.password = 'Password is required';
  else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters';

  return errors;
}

export function validateRegister(form) {
  const errors = {};
  if (!form.username?.trim()) errors.username = 'Username is required';
  else if (/\s/.test(form.username)) errors.username = 'Username must not contain spaces';
  else if (form.username.trim().length < 3) errors.username = 'Username must be at least 3 characters';

  if (!form.fullName?.trim()) errors.fullName = 'Full name is required';

  if (!form.phone?.trim()) errors.phone = 'Phone is required';

  if (!form.password) errors.password = 'Password is required';
  else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters';

  if (!form.securityQuestion) errors.securityQuestion = 'Security question is required';

  if (!form.securityAnswer?.trim()) errors.securityAnswer = 'Security answer is required';

  return errors;
}
