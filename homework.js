const courses = [
  { code: "WEB210", title: "Intro to Web", credits: 3, enrolled: 24, cap: 30 },
  { code: "WEB250", title: ".NET Web Dev", credits: 4, enrolled: 30, cap: 30 },
  { code: "DAT200", title: "SQL Fundamentals", credits: 3, enrolled: 12, cap: 25 },
  { code: "PRG115", title: "Intro to C#", credits: 4, enrolled: 28, cap: 30 },
];

const courseLine = (course) => {
    const {title, credits, code} = course;
    return `${code}: ${title} (${credits} credits)`;
}

const isFull = (course) => {
    if (course.enrolled === course.cap){
        return true;
    } else{
        return false;
    }
}

const openCourses = (courses) => {
    return courses.filter(s => s.enrolled < s.cap);
}

const courseTitles = (courses) => {
    return courses.map(s => s.title)
}

const openCourseLines = (courses) => {
    return courses.filter(s => s.enrolled < s.cap).map(s => `${s.code}: ${s.title} (${s.credits} credits)`);
}

const findCourse = (courses, code) => {
    return courses.find(s => s.code === code); 
}

const addCourse = (courses, newCourse) => {
    return [...courses, newCourse];
}
// Morgan notes: .reduce needs a variable that 
const totalCredits = (courses) => {
    return (courses.map(s => s.credits).reduce(
        (accumulator, currentValue) => accumulator + currentValue
    ))
}






