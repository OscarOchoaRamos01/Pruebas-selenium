document.addEventListener('DOMContentLoaded', () => {
  const teacherForm = document.getElementById('teacher-form');
  const teachersTbody = document.getElementById('teachers-tbody');
  const teacherCountBadge = document.getElementById('teacher-count');

  // Función para obtener y listar docentes desde la API del backend
  const fetchTeachers = async () => {
    try {
      const response = await fetch('/api/teachers');
      if (!response.ok) throw new Error('Error al obtener los docentes');
      
      const teachers = await response.json();
      renderTeachers(teachers);
    } catch (error) {
      console.error(error);
      teachersTbody.innerHTML = `
        <tr>
          <td colspan="4" style="color: var(--danger); text-align: center;">
            Error de conexión con la API del servidor.
          </td>
        </tr>
      `;
    }
  };

  // Función para renderizar los docentes en la tabla
  const renderTeachers = (teachersList) => {
    teacherCountBadge.textContent = `${teachersList.length} Docente${teachersList.length === 1 ? '' : 's'}`;
    
    if (teachersList.length === 0) {
      teachersTbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align: center; color: var(--text-muted);">
            No hay docentes registrados.
          </td>
        </tr>
      `;
      return;
    }

    teachersTbody.innerHTML = '';
    
    teachersList.forEach((teacher) => {
      const tr = document.createElement('tr');
      
      // VULNERABILIDAD INTENCIONAL de Stored XSS:
      // Usamos innerHTML para renderizar el campo 'name'. Si un atacante ingresa
      // código HTML/JS (como <img src=x onerror=alert('XSS-Almacenado')>),
      // se ejecutará en el navegador del usuario al cargarse.
      // 
      // CÓMO PREVENIRLO (Buenas Prácticas):
      // Para evitar esto, deberíamos usar textContent o sanitizar el string.
      // Ej. tdNombre.textContent = teacher.name;
      
      tr.innerHTML = `
        <td>${teacher.id}</td>
        <td class="teacher-highlight">${teacher.name}</td>
        <td>${teacher.specialty}</td>
        <td>${teacher.email}</td>
      `;
      
      teachersTbody.appendChild(tr);
    });
  };

  // Manejador de envío del formulario
  teacherForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('name');
    const specialtyInput = document.getElementById('specialty');
    const emailInput = document.getElementById('email');

    const teacherData = {
      name: nameInput.value,
      specialty: specialtyInput.value,
      email: emailInput.value
    };

    try {
      const response = await fetch('/api/teachers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(teacherData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error al guardar docente');
      }

      // Reiniciar formulario y volver a cargar la lista
      teacherForm.reset();
      await fetchTeachers();
      
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  });

  // Carga inicial
  fetchTeachers();
});
