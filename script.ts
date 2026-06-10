// type data siswa
interface StudentType {
  name: string;
  class: string;
  score: number;
}

// variable DOM
const searchName = document.getElementById("search") as HTMLInputElement;
const avg = document.getElementById("avgScore") as HTMLElement;
const tableDisplay = document.getElementById("tableDisplay") as HTMLElement;

// data
const students: StudentType[] = [
  { name: "Andi Saputra", class: "Full Stack A", score: 85 },
  { name: "Budi Santoso", class: "Full Stack A", score: 78 },
  { name: "Citra Lestari", class: "Full Stack B", score: 92 },
  { name: "Dewi Anggraini", class: "Backend Core", score: 88 },
  { name: "Eko Prasetyo", class: "Backend Core", score: 75 },
  { name: "Fina Amelia", class: "Full Stack A", score: 95 },
  { name: "Gilang Ramadhan", class: "Full Stack B", score: 80 },
  { name: "Hani Fitriani", class: "Backend Core", score: 89 },
  { name: "Irfan Hakim", class: "Full Stack B", score: 70 },
  { name: "Joko Susilo", class: "Backend Core", score: 82 },
];

// fungsi render display table
function renderTable(data: StudentType[]): void {
  tableDisplay.innerHTML = "";

  if (data.length === 0) {
    tableDisplay.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-secondary py-4">
          Data tidak ditemukan
        </td>
      </tr>
    `;

    avg.textContent = "0";
    return;
  }

  tableDisplay.innerHTML = data
    .map(
      (siswa: StudentType, index: number): string => `
        <tr>
          <td class="text-center">${index + 1}</td>
          <td>${siswa.name}</td>
          <td class="text-center">${siswa.class}</td>
          <td class="text-center">${siswa.score}</td>
        </tr>
      `,
    )
    .join("");

  const totalScore: number = data.reduce(
    (total: number, siswa: StudentType): number => total + siswa.score,
    0,
  );

  const averageScore: string = (totalScore / data.length).toFixed(2);

  avg.textContent = averageScore;
}

// event listener input search
searchName.addEventListener("input", (): void => {
  const keyword: string = searchName.value.trim().toLowerCase();

  const filteredStudents: StudentType[] = students.filter(
    (student: StudentType): boolean =>
      student.name.toLowerCase().includes(keyword),
  );

  renderTable(filteredStudents);
});

renderTable(students);