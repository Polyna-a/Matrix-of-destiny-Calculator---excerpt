function countEnergy(num) {
    while (num > 22) {
        num = num.toString().split('').reduce((sum, digit) => sum + Number(digit), 0);
    }
    return num;
}

// Populate day options
for (let i = 1; i <= 31; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = String(i).padStart(2, '0');
    document.getElementById('daySelect').appendChild(option);
}

// Populate year options
const currentYear = new Date().getFullYear();
for (let i = currentYear; i >= 1900; i--) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i + 'г';
    document.getElementById('yearSelect').appendChild(option);
}

function calculateMatrix() {
    const dayValue = document.getElementById('daySelect').value;
    const monthValue = document.getElementById('monthSelect').value;
    const yearValue = document.getElementById('yearSelect').value;
    
    if (!dayValue || !monthValue || !yearValue) {
        alert("Введите дату рождения!");
        return;
    }
    
    // Скрыть label
    const label = document.querySelector('.input label');
    if (label) {
        label.style.display = 'none';
    }
    
    const birthdate = `${yearValue}-${String(monthValue).padStart(2, '0')}-${String(dayValue).padStart(2, '0')}`;
    const date = new Date(birthdate);

    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    // main
    const dayEnergy = countEnergy(day);
    const monthEnergy = countEnergy(month);
    const yearSum = year.toString().split('').reduce((sum, digit) => sum + Number(digit), 0);
    const yearEnergy = countEnergy(yearSum);
    const totalEnergy = countEnergy(dayEnergy + monthEnergy + yearEnergy);

    // main-middle
    const dayMonthEnergy = countEnergy(dayEnergy + monthEnergy);
    const monthYearEnergy = countEnergy(monthEnergy + yearEnergy);
    const yearTotalEnergy = countEnergy(yearEnergy + totalEnergy);
    const totalDayEnergy = countEnergy(totalEnergy + dayEnergy);

    // center
    const mainEnergy = countEnergy(dayEnergy + dayMonthEnergy + monthYearEnergy + monthEnergy + yearEnergy + yearTotalEnergy + totalEnergy + totalDayEnergy);

    // main 1. step
    const firstDayEnergy = countEnergy(dayEnergy + mainEnergy);
    const firstMonthEnergy = countEnergy(monthEnergy + mainEnergy);
    const firstYearEnergy = countEnergy(yearEnergy + mainEnergy);
    const firstTotalEnergy = countEnergy(totalEnergy + mainEnergy);

    // main 2. step
    const secondDayEnergy = countEnergy(dayEnergy + firstDayEnergy);
    const secondMonthEnergy = countEnergy(monthEnergy + firstMonthEnergy);
    const secondYearEnergy = countEnergy(yearEnergy + firstYearEnergy);
    const secondTotalEnergy = countEnergy(totalEnergy + firstTotalEnergy);

    // main 3. step
    const thirdDayEnergy = countEnergy(mainEnergy + firstDayEnergy);
    const thirdMonthEnergy = countEnergy(mainEnergy + firstMonthEnergy);

    // main-middle 1. step
    const firstDayMonthEnergy = countEnergy(dayMonthEnergy + mainEnergy);
    const firstMonthYearEnergy = countEnergy(monthYearEnergy + mainEnergy);
    const firstYearTotalEnergy = countEnergy(yearTotalEnergy + mainEnergy);
    const firstTotalDayEnergy = countEnergy(totalDayEnergy + mainEnergy);

    // main-middle 2. step
    const secondDayMonthEnergy = countEnergy(dayMonthEnergy + firstDayMonthEnergy);
    const secondMonthYearEnergy = countEnergy(monthYearEnergy + firstMonthYearEnergy);
    const secondYearTotalEnergy = countEnergy(yearTotalEnergy + firstYearTotalEnergy);
    const secondTotalDayEnergy = countEnergy(totalDayEnergy + firstTotalDayEnergy);

    // main-middle 3. step
    const thirdYearTotalEnergy = countEnergy(firstTotalEnergy + firstYearEnergy);

    // money&love
    const moneyEnergy = countEnergy(firstYearEnergy + thirdYearTotalEnergy);
    const loveEnergy = countEnergy(firstTotalEnergy + thirdYearTotalEnergy);

    // personal
    const skyEnergy = countEnergy(monthEnergy + totalEnergy);
    const groundEnergy = countEnergy(dayEnergy + yearEnergy);
    const personalEnergy = countEnergy(skyEnergy + groundEnergy);

    // social
    const menEnergy = countEnergy(dayMonthEnergy + yearTotalEnergy);
    const womenEnergy = countEnergy(totalDayEnergy + monthYearEnergy);
    const socialEnergy = countEnergy(menEnergy + womenEnergy);

    // inner&planetary
    const innerEnergy = countEnergy(personalEnergy + socialEnergy);
    const planetaryEnergy = countEnergy(socialEnergy + innerEnergy);

    // destiny table
    const des1 = countEnergy(skyEnergy + groundEnergy);

    const des2 = countEnergy(menEnergy + womenEnergy);

    const des3 = countEnergy(des2 + des1);

    const des4 = countEnergy(des3 + des2);

    const des5 = countEnergy(des4 + des3);

    const des6 = countEnergy(des5 + des4);

    const des7 = countEnergy(des6 + des5);

    const des8 = countEnergy(des7 + des6);

    // console.log({ dayEnergy, monthEnergy, yearEnergy, totalEnergy });

    // Beginning
    // age
    const today = new Date();
    let age = today.getFullYear() - year;
    const monthDiff = today.getMonth() - (month - 1);
    const dayDiff = today.getDate() - day;
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;

    function getYearWord(num) {
        num = Math.abs(num) % 100;
        const lastDigit = num % 10;

        if (num > 10 && num < 20) return 'лет';
        if (lastDigit === 1) return 'год';
        if (lastDigit >= 2 && lastDigit <= 4) return 'года';
        return 'лет';
    }

    // personal & ancestral power
    const personalpower = countEnergy(dayEnergy + monthEnergy + yearEnergy + totalEnergy);
    const ancestralpower = countEnergy(dayMonthEnergy + monthYearEnergy + yearTotalEnergy + totalDayEnergy);

    // soulevolution
    const soulevolution = countEnergy(personalpower + ancestralpower);


    // main
    document.getElementById('day').textContent = dayEnergy;
    document.getElementById('month').textContent = monthEnergy;
    document.getElementById('year').textContent = yearEnergy;
    document.getElementById('wholedate').textContent = totalEnergy;

    // main-middle
    document.getElementById('day-month').textContent = dayMonthEnergy;
    document.getElementById('month-year').textContent = monthYearEnergy;
    document.getElementById('year-wholedate').textContent = yearTotalEnergy;
    document.getElementById('wholedate-day').textContent = totalDayEnergy;

    // center
    document.getElementById('star').textContent = mainEnergy;

    // main 1. step
    document.getElementById('day1').textContent = firstDayEnergy;
    document.getElementById('month1').textContent = firstMonthEnergy;
    document.getElementById('year1').textContent = firstYearEnergy;
    document.getElementById('wholedate1').textContent = firstTotalEnergy;

    // main 2. step
    document.getElementById('day2').textContent = secondDayEnergy;
    document.getElementById('month2').textContent = secondMonthEnergy;
    document.getElementById('year2').textContent = secondYearEnergy;
    document.getElementById('wholedate2').textContent = secondTotalEnergy;

    // main 3. step
    document.getElementById('day3').textContent = thirdDayEnergy;
    document.getElementById('month3').textContent = thirdMonthEnergy;

    // main-middle 1. step
    document.getElementById('day-month1').textContent = firstDayMonthEnergy;
    document.getElementById('month-year1').textContent = firstMonthYearEnergy;
    document.getElementById('year-wholedate1').textContent = firstYearTotalEnergy;
    document.getElementById('wholedate-day1').textContent = firstTotalDayEnergy;

    // main-middle 2. step
    document.getElementById('day-month2').textContent = secondDayMonthEnergy;
    document.getElementById('month-year2').textContent = secondMonthYearEnergy;
    document.getElementById('year-wholedate2').textContent = secondYearTotalEnergy;
    document.getElementById('wholedate-day2').textContent = secondTotalDayEnergy;

    // main-middle 3. step
    document.getElementById('year-wholedate3').textContent = thirdYearTotalEnergy;

    // money&love
    document.getElementById('money').textContent = moneyEnergy;
    document.getElementById('love').textContent = loveEnergy;

    // personal
    document.getElementById('sky').textContent = des7;
    document.getElementById('ground').textContent = des1;

    // social
    document.getElementById('men').textContent = des3;
    document.getElementById('women').textContent = des2;

    // inner&planetary
    document.getElementById('social').textContent = des5;
    document.getElementById('personal').textContent = des4;
    document.getElementById('inner').textContent = des6;
    document.getElementById('planetary').textContent = des8;

    // beginning
    // age
    document.getElementById('yourage').textContent = `Возраст: ${age} ${getYearWord(age)}`;

    // power & ascentral power
    document.getElementById('personalpower').textContent = `Личная сила: ${personalpower}`;
    document.getElementById('ancestralpower').textContent = `Родовая сила: ${ancestralpower}`;

    // soulevolution
    document.getElementById('soulevolution').textContent = `Эволюция души: ${soulevolution}`;


    const sum9 = countEnergy(yearEnergy + secondYearEnergy + firstYearEnergy + mainEnergy + thirdDayEnergy + firstDayEnergy + secondDayEnergy + dayEnergy);
    const telo9 = countEnergy(totalEnergy + secondTotalEnergy + firstTotalEnergy + mainEnergy + thirdMonthEnergy + firstMonthEnergy + secondMonthEnergy + monthEnergy);
    const realsum9 = yearEnergy + secondYearEnergy + firstYearEnergy + mainEnergy + thirdDayEnergy + firstDayEnergy + secondDayEnergy + dayEnergy;
    const realtelo9 = totalEnergy + secondTotalEnergy + firstTotalEnergy + mainEnergy + thirdMonthEnergy + firstMonthEnergy + secondMonthEnergy + monthEnergy;

    const sum10 = countEnergy(sum9 + realsum9);
    const telo10 = countEnergy(telo9 + realtelo9);

    const sum11 = countEnergy((sum9 + realsum9) + sum10);
    const telo11 = countEnergy((telo9 + realtelo9) + telo10);

    const sum12 = countEnergy(((sum9 + realsum9) + sum10) + sum11);
    const telo12 = countEnergy(((telo9 + realtelo9) + telo10) + telo11);

    const sum13 = countEnergy(yearEnergy + secondYearEnergy + firstYearEnergy + mainEnergy + thirdDayEnergy + firstDayEnergy + secondDayEnergy + dayEnergy + sum9 + sum10 + sum11 + sum12);
    const telo13 = countEnergy(totalEnergy + secondTotalEnergy + firstTotalEnergy + mainEnergy + thirdMonthEnergy + firstMonthEnergy + secondMonthEnergy + monthEnergy + telo9 + telo10 + telo11 + telo12);

    const chakraData = {
        13: { sum: sum13, telo: telo13 },
        12: { sum: sum12, telo: telo12 },
        11: { sum: sum11, telo: telo11 },
        10: { sum: sum10, telo: telo10 },
        9: { sum: sum9, telo: telo9 },
        8: { sum: dayEnergy, telo: monthEnergy },
        7: { sum: secondDayEnergy, telo: secondMonthEnergy },
        6: { sum: firstDayEnergy, telo: firstMonthEnergy },
        5: { sum: thirdDayEnergy, telo: thirdMonthEnergy },
        4: { sum: mainEnergy, telo: mainEnergy },
        3: { sum: firstYearEnergy, telo: firstTotalEnergy },
        2: { sum: secondYearEnergy, telo: secondTotalEnergy },
        1: { sum: yearEnergy, telo: totalEnergy },
    };

    let totalEnergyAll = 0; // сумма energyValue от 1 до 12
    for (const chakra in chakraData) {
        const sumValue = chakraData[chakra].sum;
        const teloValue = chakraData[chakra].telo;
        const energyValue = countEnergy(sumValue + teloValue);

        document.getElementById(`sum${chakra}`).textContent = sumValue;
        document.getElementById(`telo${chakra}`).textContent = teloValue;
        document.getElementById(`energy${chakra}`).textContent = energyValue;

        if (chakra >= 1 && chakra <= 12) {
            totalEnergyAll += energyValue;
        }
        chakraData[13].total = totalEnergyAll;
    }

    document.getElementById("energy13").textContent = countEnergy(totalEnergyAll);
    const mainTable = countEnergy(sum13 + telo13 + (countEnergy(totalEnergyAll)));
    document.getElementById("telo14").textContent = mainTable;


    // 0-10
    const five = countEnergy(dayEnergy + dayMonthEnergy);
    document.getElementById("five").textContent = five;

    const twothree = countEnergy(five + dayEnergy);
    const threefour = countEnergy(five + twothree);
    const onetwo = countEnergy(twothree + dayEnergy);

    const seveneight = countEnergy(five + dayMonthEnergy);
    const sixseven = countEnergy(five + seveneight);
    const eightnine = countEnergy(dayMonthEnergy + seveneight);

    document.getElementById("one-two").textContent = onetwo;
    document.getElementById("two-three").textContent = twothree;
    document.getElementById("three-four").textContent = threefour;
    document.getElementById("six-seven").textContent = sixseven;
    document.getElementById("seven-eight").textContent = seveneight;
    document.getElementById("eight-nine").textContent = eightnine;

    // 10-20
    const fifteen = countEnergy(dayMonthEnergy + monthEnergy);
    document.getElementById("fifteen").textContent = fifteen;

    const twelvethirteen = countEnergy(fifteen + dayMonthEnergy);
    const thirteenfourteen = countEnergy(twelvethirteen + fifteen);
    const eleventwelve = countEnergy(twelvethirteen + dayMonthEnergy);

    const seventeeneighteen = countEnergy(fifteen + monthEnergy);
    const eighteennineteen = countEnergy(seventeeneighteen + monthEnergy);
    const sixteenseventeen = countEnergy(seventeeneighteen + fifteen);

    document.getElementById("eleven-twelve").textContent = eleventwelve;
    document.getElementById("twelve-thirteen").textContent = twelvethirteen;
    document.getElementById("thirteen-fourteen").textContent = thirteenfourteen;
    document.getElementById("sixteen-seventeen").textContent = sixteenseventeen;
    document.getElementById("seventeen-eighteen").textContent = seventeeneighteen;
    document.getElementById("eighteen-nineteen").textContent = eighteennineteen;


    // 20-30
    const twentyfive = countEnergy(monthEnergy + monthYearEnergy);
    document.getElementById("two5").textContent = twentyfive;

    const twentytwo = countEnergy(twentyfive + monthEnergy);
    const twentythree = countEnergy(twentyfive + twentytwo);
    const twentyone = countEnergy(twentytwo + monthEnergy);

    const twentyseven = countEnergy(twentyfive + monthYearEnergy);
    const twentysix = countEnergy(twentyseven + twentyfive);
    const twentyeight = countEnergy(twentyseven + monthYearEnergy);

    document.getElementById("two1").textContent = twentyone;
    document.getElementById("two2").textContent = twentytwo;
    document.getElementById("two3").textContent = twentythree;
    document.getElementById("two6").textContent = twentysix;
    document.getElementById("two7").textContent = twentyseven;
    document.getElementById("two8").textContent = twentyeight;


    // 30-40
    const thirtyfive = countEnergy(monthYearEnergy + yearEnergy);
    document.getElementById("three5").textContent = thirtyfive;

    const thirtytwo = countEnergy(monthYearEnergy + thirtyfive);
    const thirtyone = countEnergy(monthYearEnergy + thirtytwo);
    const thirtythree = countEnergy(thirtyfive + thirtytwo);

    const thirtyseven = countEnergy(thirtyfive + yearEnergy);
    const thirtysix = countEnergy(thirtyseven + thirtyfive);
    const thirtyeight = countEnergy(yearEnergy + thirtyseven);

    document.getElementById("three1").textContent = thirtyone;
    document.getElementById("three2").textContent = thirtytwo;
    document.getElementById("three3").textContent = thirtythree;
    document.getElementById("three6").textContent = thirtysix;
    document.getElementById("three7").textContent = thirtyseven;
    document.getElementById("three8").textContent = thirtyeight;

    // 40-50
    const fourtyfive = countEnergy(yearEnergy + yearTotalEnergy);
    document.getElementById("four5").textContent = fourtyfive;

    const fourtytwo = countEnergy(yearEnergy + fourtyfive);
    const fourtyone = countEnergy(fourtytwo + yearEnergy);
    const fourtythree = countEnergy(fourtytwo + fourtyfive);

    const fourtyseven = countEnergy(fourtyfive + yearTotalEnergy);
    const fourtysix = countEnergy(fourtyseven + fourtyfive);
    const fourtyeight = countEnergy(fourtyseven + yearTotalEnergy);

    document.getElementById("four1").textContent = fourtyone;
    document.getElementById("four2").textContent = fourtytwo;
    document.getElementById("four3").textContent = fourtythree;
    document.getElementById("four6").textContent = fourtysix;
    document.getElementById("four7").textContent = fourtyseven;
    document.getElementById("four8").textContent = fourtyeight;


    // 50-60
    const fiftyfive = countEnergy(yearTotalEnergy + totalEnergy);
    document.getElementById("five5").textContent = fiftyfive;

    const fiftytwo = countEnergy(yearTotalEnergy + fiftyfive);
    const fiftyone = countEnergy(fiftytwo + yearTotalEnergy);
    const fiftythree = countEnergy(fiftytwo + fiftyfive);

    const fiftyseven = countEnergy(fiftyfive + totalEnergy);
    const fiftysix = countEnergy(fiftyseven + fiftyfive);
    const fiftyeight = countEnergy(fiftyseven + totalEnergy);

    document.getElementById("five1").textContent = fiftyone;
    document.getElementById("five2").textContent = fiftytwo;
    document.getElementById("five3").textContent = fiftythree;
    document.getElementById("five6").textContent = fiftysix;
    document.getElementById("five7").textContent = fiftyseven;
    document.getElementById("five8").textContent = fiftyeight;

    // 60-70
    const sixtyfive = countEnergy(totalEnergy + totalDayEnergy);
    document.getElementById("six5").textContent = sixtyfive;

    const sixtytwo = countEnergy(sixtyfive + totalEnergy);
    const sixtyone = countEnergy(sixtytwo + totalEnergy);
    const sixtythree = countEnergy(sixtytwo + sixtyfive);

    const sixtyseven = countEnergy(sixtyfive + totalDayEnergy);
    const sixtysix = countEnergy(sixtyseven + sixtyfive);
    const sixtyeight = countEnergy(sixtyseven + totalDayEnergy);

    document.getElementById("six1").textContent = sixtyone;
    document.getElementById("six2").textContent = sixtytwo;
    document.getElementById("six3").textContent = sixtythree;
    document.getElementById("six6").textContent = sixtysix;
    document.getElementById("six7").textContent = sixtyseven;
    document.getElementById("six8").textContent = sixtyeight;
    // 70-80
    const seventyfive = countEnergy(totalDayEnergy + dayEnergy);
    document.getElementById("seven5").textContent = seventyfive;

    const seventytwo = countEnergy(totalDayEnergy + seventyfive);
    const seventyone = countEnergy(totalDayEnergy + seventytwo);
    const seventythree = countEnergy(seventytwo + seventyfive);

    const seventyseven = countEnergy(dayEnergy + seventyfive);
    const seventysix = countEnergy(seventyseven + seventyfive);
    const seventyeight = countEnergy(seventyseven + dayEnergy);

    document.getElementById("seven1").textContent = seventyone;
    document.getElementById("seven2").textContent = seventytwo;
    document.getElementById("seven3").textContent = seventythree;
    document.getElementById("seven6").textContent = seventysix;
    document.getElementById("seven7").textContent = seventyseven;
    document.getElementById("seven8").textContent = seventyeight;
}