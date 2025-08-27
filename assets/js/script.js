$(document).ready(function () {
    const apiURL = 'https://api.boostr.cl/feriados/en.json';

    $.ajax({
        url: apiURL,
        type: 'GET',
        dataType: 'json',
        success: function (response) {
            // Ocultar la alerta de carga
            $('#loading-alert').hide();

            // Verificar si la respuesta es exitosa y si contiene datos
            if (response.status === 'success' && response.data && response.data.length > 0) {
                $('#holidays-container').show();
                let tableBody = $('#holidays-body');

                // Iterar sobre el array de feriados y agregar filas a la tabla
                $.each(response.data, function (index, holiday) {
                    const inalienableStatus = holiday.inalienable ? 'Irrenunciable' : 'No Irrenunciable';
                    let row = `<tr>
                        <td>${holiday.date}</td>
                        <td>${holiday.title}</td>
                        <td>${holiday.type}</td>
                        <td>${inalienableStatus}</td>
                    </tr>`;
                    tableBody.append(row);
                });
            } else {
                // Si no hay datos, mostrar la alerta correspondiente
                $('#no-holidays-alert').show();
            }
        },
        error: function (error) {
            // Ocultar la alerta de carga y mostrar un mensaje de error
            $('#loading-alert').hide();
            console.error('Error al consumir la API:', error);
            $('#no-holidays-alert').text('Error al cargar los feriados. Por favor, inténtelo de nuevo más tarde.').show();
        }
    });
});