class Coach {
    constructor(coach, specialization, rating) {
        this.coach = coach;
        this.specialization = specialization;
        this.rating = rating;
    }
    displayInfo() {
return `Coach: ${this.coach},
Specialization: ${this.specialization}, 
Rating: ${this.rating}`
    }
}

const coach1 = new Coach('John Doe', 'Fitness', 4.7);
const coach2 = new Coach('Alice Smith', 'Yoga', 4.9);

console.log(coach1.displayInfo());
console.log(coach2.displayInfo());