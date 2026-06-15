const canvas = document.getElementById('cookingCanvas');
const ctx = canvas.getContext('2d');

// ক্যানভাস সাইজ হোল্ডারের সাথে ফিক্স করা
canvas.width = 450;
canvas.height = 450;

const floatingIngredients = [];

// ৩৭০ মশলা ও বাসমতি চালের কণার ক্লাস ইঞ্জিন
class SpiceParticle {
    constructor() {
        // কণাগুলো ঠিক হাঁড়ির গরম বিরিয়ানি লেয়ার থেকে জেনারেট হবে
        this.x = 100 + Math.random() * 250;
        this.y = 270; 
        
        // ১ = লম্বা বাসমতি চাল, ২ = সবুজ এলাচ, ৩ = গোলমরিচ / শাহী মশলা দানা
        this.ingredientType = Math.floor(Math.random() * 3) + 1;
        
        this.baseSize = Math.random() * 3 + 2;
        this.length = this.ingredientType === 1 ? this.baseSize * 3.2 : this.baseSize; // চাল লম্বা হবে
        
        // ওপরে এবং চারপাশে ওড়ার অর্গানিক স্পিড ভ্যালু
        this.vx = (Math.random() - 0.5) * 2.5;
        this.vy = Math.random() * -2.2 - 1.2; 
        
        // রিলসের হুবহু গোল্ডেন এবং লাইট কালার স্কিম
        if (this.ingredientType === 1) {
            this.color = '#fff6cc'; // বাসমতি চালের ক্রিম কালার
        } else if (this.ingredientType === 2) {
            this.color = '#96a869'; // এলাচের হালকা সবুজ টোন
        } else {
            this.color = '#d47a22'; // শাহী জিরা/স্টার অ্যানিসের গোল্ডেন ব্রাউন
        }
        
        this.alpha = 1;
        this.fadeSpeed = Math.random() * 0.005 + 0.003;
        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.04;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.rotationSpeed;
        this.alpha -= this.fadeSpeed; // ওপরে উঠতে উঠতে হালকা হয়ে মিলিয়ে যাবে
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        // রিলসের সেই সিগনেচার নিয়ন গোল্ডেন লাইটিং বা গ্লো ইফেক্ট
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#ffaa00';
        
        ctx.beginPath();
        if (this.ingredientType === 1) {
            // নিখুঁত চিকন বাসমতি চালের দানা ড্র করা
            ctx.ellipse(0, 0, this.baseSize / 2, this.length / 2, 0, 0, Math.PI * 2);
        } else if (this.ingredientType === 2) {
            // উপবৃত্তাকার সুগন্ধি এলাচ
            ctx.ellipse(0, 0, this.baseSize, this.baseSize * 1.5, 0, 0, Math.PI * 2);
        } else {
            // গোলমরিচ বা ছোট মশলার দানা
            ctx.arc(0, 0, this.baseSize / 1.3, 0, Math.PI * 2);
        }
        
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
}

// রিয়েল-টাইম এনিমেশন রেন্ডার ইঞ্জিন লুপ
function startCookingAnimation() {
    // আগের ফ্রেম ডিলিট করা
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // স্ক্রিনে অনবরত ৩৭০টি উপাদানের পার্টিকল রিলিজ করা
    if (floatingIngredients.length < 160) {
        floatingIngredients.push(new SpiceParticle());
    }

    for (let i = 0; i < floatingIngredients.length; i++) {
        floatingIngredients[i].update();
        floatingIngredients[i].draw();
        
        // স্ক্রিনের বাইরে চলে গেলে বা ভ্যানিশ হলে মেমোরি থেকে ডিলিট
        if (floatingIngredients[i].alpha <= 0 || floatingIngredients[i].y < 0) {
            floatingIngredients.splice(i, 1);
            i--;
        }
    }

    requestAnimationFrame(startCookingAnimation);
}

// অ্যানিমেশন ইঞ্জিন চালু করা
startCookingAnimation();