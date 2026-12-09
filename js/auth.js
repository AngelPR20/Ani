// ==========================================
// LÓGICA COMPARTIDA PARA PÁGINAS DE AUTENTICACIÓN
// (login.html, forgot-password.html, reset-password.html)
// ==========================================

// --- Alternar tema claro/oscuro (mismo localStorage que el resto de la app) ---
function initAuthThemeToggle() {
    const btn = document.getElementById('btnToggleAuthTheme');
    const icon = document.getElementById('authThemeIcon');
    if (!btn || !icon) return;

    const applyIcon = (theme) => {
        icon.classList.toggle('fa-moon', theme !== 'dark');
        icon.classList.toggle('fa-sun', theme === 'dark');
    };

    applyIcon(document.documentElement.getAttribute('data-bs-theme') || 'light');

    btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-bs-theme', next);
        localStorage.setItem('finanzaspro_theme', next);
        applyIcon(next);
    });
}

// --- Mostrar/ocultar contraseña: aplica a todo botón .password-toggle-btn con data-target ---
// El botón solo se muestra cuando el campo correspondiente tiene texto escrito.
function initPasswordToggles() {
    document.querySelectorAll('.password-toggle-btn').forEach(btn => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;

        const updateVisibility = () => {
            btn.classList.toggle('visible', input.value.length > 0);
        };

        // Estado inicial (por si el navegador autocompleta el campo al cargar)
        updateVisibility();
        input.addEventListener('input', updateVisibility);

        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            const isHidden = input.type === 'password';
            input.type = isHidden ? 'text' : 'password';
            if (icon) {
                icon.classList.toggle('fa-eye', !isHidden);
                icon.classList.toggle('fa-eye-slash', isHidden);
            }
            input.focus();
        });
    });
}

// --- Validación visual en tiempo real ---
// Bootstrap solo pinta el estado inválido/válido (y el ícono de fondo que se solapa
// con el botón del ojo) cuando el campo tiene la clase .is-invalid/.is-valid, o cuando
// el formulario tiene .was-validated. Para que el feedback (incluido el de "las
// contraseñas no coinciden") se muestre de inmediato mientras el usuario escribe —y no
// solo al enviar el formulario— aplicamos esas clases explícitamente aquí.
function initRealtimeValidation() {
    document.querySelectorAll('form[novalidate]').forEach(form => {
        const fields = Array.from(form.querySelectorAll('.form-control[required]'));

        const markField = (field) => {
            if (field.checkValidity()) {
                field.classList.remove('is-invalid');
                field.classList.toggle('is-valid', field.value.length > 0);
            } else {
                field.classList.remove('is-valid');
                field.classList.add('is-invalid');
            }
        };

        fields.forEach(field => {
            field.addEventListener('input', () => markField(field));
            field.addEventListener('blur', () => markField(field));
        });

        // Al intentar enviar, se marcan todos los campos (incluso los que el usuario
        // nunca llegó a tocar) para que ningún error quede sin mostrarse.
        form.addEventListener('submit', () => {
            fields.forEach(markField);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initAuthThemeToggle();
    initPasswordToggles();
    initRealtimeValidation();
});