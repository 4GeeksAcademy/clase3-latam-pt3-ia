const form = document.getElementById("order-form");
const globalMessage = document.getElementById("global-message");

const fields = {
  fullName: {
    element: document.getElementById("fullName"),
    errorElement: document.getElementById("error-fullName"),
    validate: (value) => {
      if (value.trim().length < 2) {
        return "Por favor, introduce tu nombre completo (al menos 2 caracteres).";
      }
      return "";
    }
  },
  email: {
    element: document.getElementById("email"),
    errorElement: document.getElementById("error-email"),
    validate: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value.trim())) {
        return "Por favor, introduce una direccion de email valida.";
      }
      return "";
    }
  },
  phone: {
    element: document.getElementById("phone"),
    errorElement: document.getElementById("error-phone"),
    validate: (value) => {
      const digitsOnly = value.replace(/\D/g, "");
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return "Por favor, introduce un telefono con entre 7 y 15 digitos.";
      }
      return "";
    }
  },
  eventDate: {
    element: document.getElementById("eventDate"),
    errorElement: document.getElementById("error-eventDate"),
    validate: (value) => {
      if (!value) {
        return "Por favor, elige una fecha al menos 3 dias desde hoy.";
      }

      const selectedDate = new Date(`${value}T00:00:00`);
      const minDate = new Date();
      minDate.setHours(0, 0, 0, 0);
      minDate.setDate(minDate.getDate() + 3);

      if (selectedDate < minDate) {
        return "Por favor, elige una fecha al menos 3 dias desde hoy.";
      }
      return "";
    }
  },
  guestCount: {
    element: document.getElementById("guestCount"),
    errorElement: document.getElementById("error-guestCount"),
    validate: (value) => {
      const guests = Number(value);
      if (!Number.isInteger(guests) || guests < 5 || guests > 500) {
        return "Por favor, introduce un numero entre 5 y 500.";
      }
      return "";
    }
  },
  productType: {
    element: document.getElementById("productType"),
    errorElement: document.getElementById("error-productType"),
    validate: (value) => {
      if (!value) {
        return "Por favor, selecciona un tipo de producto.";
      }
      return "";
    }
  },
  specialRequests: {
    element: document.getElementById("specialRequests"),
    errorElement: document.getElementById("error-specialRequests"),
    validate: (value) => {
      if (value.length > 300) {
        return "Las peticiones especiales no pueden superar 300 caracteres.";
      }
      return "";
    }
  }
};

function setValidState(input) {
  input.classList.remove("border-red-600", "focus:border-red-600", "focus:ring-red-100");
  input.classList.add("border-emerald-600", "focus:border-emerald-600", "focus:ring-emerald-100");
  input.setAttribute("aria-invalid", "false");
}

function setInvalidState(input) {
  input.classList.remove("border-emerald-600", "focus:border-emerald-600", "focus:ring-emerald-100");
  input.classList.add("border-red-600", "focus:border-red-600", "focus:ring-red-100");
  input.setAttribute("aria-invalid", "true");
}

function clearFieldState(input) {
  input.classList.remove(
    "border-red-600",
    "focus:border-red-600",
    "focus:ring-red-100",
    "border-emerald-600",
    "focus:border-emerald-600",
    "focus:ring-emerald-100"
  );
  input.classList.add("border-stone-300", "focus:border-orange-500", "focus:ring-orange-200");
  input.removeAttribute("aria-invalid");
}

function validateField(fieldKey) {
  const field = fields[fieldKey];
  const value = field.element.value;
  const errorText = field.validate(value);

  if (errorText) {
    field.errorElement.textContent = errorText;
    setInvalidState(field.element);
    return false;
  }

  field.errorElement.textContent = "";
  setValidState(field.element);
  return true;
}

function setMinimumEventDate() {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 3);
  const yyyy = minDate.getFullYear();
  const mm = String(minDate.getMonth() + 1).padStart(2, "0");
  const dd = String(minDate.getDate()).padStart(2, "0");
  fields.eventDate.element.min = `${yyyy}-${mm}-${dd}`;
}

Object.keys(fields).forEach((fieldKey) => {
  const input = fields[fieldKey].element;
  input.addEventListener("blur", () => validateField(fieldKey));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let allValid = true;
  Object.keys(fields).forEach((fieldKey) => {
    const currentFieldIsValid = validateField(fieldKey);
    if (!currentFieldIsValid) {
      allValid = false;
    }
  });

  if (!allValid) {
    globalMessage.textContent = "";
    return;
  }

  globalMessage.textContent =
    "¡Tu pedido ha sido recibido! Nos pondremos en contacto contigo en menos de 24 horas.";
});

form.addEventListener("reset", () => {
  Object.keys(fields).forEach((fieldKey) => {
    const field = fields[fieldKey];
    field.errorElement.textContent = "";
    clearFieldState(field.element);
  });

  globalMessage.textContent = "";
});

setMinimumEventDate();
