// مصفوفة لحفظ بيانات الطلاب
let studentsList = [];

// إنشاء كلاس الطالب
class Student {

    // الحقول الخاصة
    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {

        if (!name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.#name = name.trim();

        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    // حماية درجات المواد
    set subject1(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }
        this.#subject1 = Number(value);
    }

    set subject2(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }
        this.#subject2 = Number(value);
    }

    set subject3(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }
        this.#subject3 = Number(value);
    }

    // حماية نسبة الحضور
    set attendance(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }
        this.#attendance = Number(value);
    }

    // دوال الحصول على البيانات
    get name() {
        return this.#name;
    }

    get average() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }

    get attendance() {
        return this.#attendance;
    }
}

// الإمساك بعناصر الصفحة
const studentName = document.getElementById("studentName");
const subject1 = document.getElementById("subject1");
const subject2 = document.getElementById("subject2");
const subject3 = document.getElementById("subject3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudent");
const mercyBtn = document.getElementById("mercyCommittee");

const errorMessage = document.getElementById("errorMessage");
const studentsDisplay = document.getElementById("studentsDisplay");
const report = document.getElementById("report");

// حماية الأسماء عند عرضها في HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return entities[char];
    });
}

// إضافة طالب جديد
addStudentBtn.onclick = function () {

    try {

        errorMessage.textContent = "";

        // إنشاء كائن جديد
        const student = new Student(
            studentName.value,
            subject1.value,
            subject2.value,
            subject3.value,
            attendance.value
        );

        // حفظ الطالب في المصفوفة
        studentsList.push(student);

        // عرض الطالب على الشاشة
        studentsDisplay.innerHTML += `
            <div class="alert alert-info">
                اسم الطالب: ${escapeHTML(student.name)}
                - المتوسط: ${student.average.toFixed(2)}
            </div>
        `;

        // تفريغ حقول الإدخال
        studentName.value = "";
        subject1.value = "";
        subject2.value = "";
        subject3.value = "";
        attendance.value = "";

    } catch (error) {

        // عرض رسالة الخطأ
        errorMessage.textContent = error.message;

    }
};

// تشغيل لجنة الرأفة
mercyBtn.onclick = function () {

    // استخراج الطلاب المتعثرين
    const strugglingStudents = studentsList.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    // إضافة 5 درجات رأفة لكل طالب
    const updatedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            newAverage: student.average + 5
        };
    });

    // حساب المتوسط العام بعد الرأفة
    let generalAverage = 0;

    if (updatedStudents.length > 0) {

        const total = updatedStudents.reduce((sum, student) => {
            return sum + student.newAverage;
        }, 0);

        generalAverage = total / updatedStudents.length;
    }

    // تجهيز أسماء الطلاب
    let studentsNames = "";

    updatedStudents.forEach(student => {
        studentsNames += `
            <li>
                ${escapeHTML(student.name)}
                - المتوسط بعد الرأفة: ${student.newAverage.toFixed(2)}
            </li>
        `;
    });

    // عرض التقرير النهائي
    if (updatedStudents.length === 0) {

        report.innerHTML = `
            <div class="alert alert-warning">
                لا يوجد طلاب متعثرون في الوقت الحالي.
            </div>
        `;

    } else {

        report.innerHTML = `
            <div class="alert alert-success">
                <h5>التقرير النهائي للجنة الرأفة</h5>

                <p>عدد الطلاب المتعثرين: ${updatedStudents.length}</p>

                <h6>أسماء الطلاب:</h6>

                <ul>
                    ${studentsNames}
                </ul>

                <p>
                    المتوسط العام بعد الرأفة:
                    ${generalAverage.toFixed(2)}
                </p>
            </div>
        `;
    }

};