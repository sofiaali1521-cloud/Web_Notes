const container = document.getElementById("container");

async function getData() {
    try {

        const response = await fetch("https://hayes-bands-ham-configured.trycloudflare.com/data");

        const data = await response.json();

        console.log(data);

        data.forEach(student => {

            container.innerHTML += `
                <div class="card">
                    <h2>${student.name}</h2>
                    <p>Email: ${student.email}</p>
                    <p>Course: ${student.course}</p>
                </div>
            `;

        });

    }
    catch(error) {
        console.log(error);

        container.innerHTML = `
            <h2>Data Load Failed</h2>
        `;
    }
}

getData();