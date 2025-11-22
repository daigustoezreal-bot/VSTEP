document.addEventListener('DOMContentLoaded', () => {

    // --- DỮ LIỆU BÀI THI (4 PHẦN) ---
    const testData = [
        // --- PART 1: The Art of Arguing ---
        {
            id: 0,
            title: "Part 1: The Art of Arguing",
            passage: `
                <h3 class="passage-title">The Art of Arguing</h3>
                <p>It’s a fact that most people don’t like to fight. It is just human nature to want to avoid a confrontation. However, throughout our lifetime, there will inevitably be situations where we are called upon to defend our opinion on a topic against someone else’s.</p>
                <h4>Argue Skillfully</h4>
                <p>The ability to take a stand, and skillfully present your point of view is a fundamental skill that will help you in business, as well as other aspects of life. You may win some arguments, you may lose - more often than not, you will come up with a negotiated agreement. But how you present your case and yourself, regardless of the outcome, will leave a lasting impression of who you are as a person and a leader.</p>
                <h4>Be Prepared</h4>
                <p>The first thing to remember is to be prepared. If you feel strongly about a topic, know it well. Take special measures to get the relevant facts and find out as much about the topic as you possibly can. Preparation is the only aspect of an argument or negotiation over which you have total control. You can never control what actually happens during an argument, but being prepared can help you stand on firm ground.</p>
                <h4>Know Your Opponent</h4>
                <p>In any serious discussion, it is not enough to simply understand your own point of view. It is equally, if not more important, to understand and never underestimate your opponent. It is important to understand that your opponent feels about his opinion as strongly as you feel about yours. Do not put down your opponent’s ideas. Show politely that you understand, but that your opinion is different.</p>
                <h4>Listen Closely</h4>
                <p>Throughout an argument, it is important to listen. Listening carefully and asking relevant questions, shows that you are truly involved in the discussion and allows you to receive important information that will eventually lead to an outcome. Be sure to listen with an open mind, even if you believe the other side is taking a ridiculous position.</p>
                <h4>Keep Cool</h4>
                <p>Always keep your emotions under control. When arguments get emotionally heated, both sides tend to lose control and the discussion process breaks down. No matter how intensely you feel about a topic, keep a calm voice. Sometimes it may even help to take a deep breath and count to ten.</p>
                <h4>Know When to Stop</h4>
                <p>Finally, accept the fact that some arguments do not have a clear-cut outcome. Know when enough is enough, and simply agree to disagree. Remember these simple tips the next time you are confronted with an argument, and you may just come out on top.</p>
            `,
            questions: [
                { id: 1, text: "1. The reading passage is primarily about", type: 'mcq', options: ["A. how to stay calm in an argument", "B. how to avoid arguments", "C. how to argue effectively", "D. why people don't like to argue"], answer: "C" },
                { id: 2, text: "2. Which heading is about knowing about your topic before you begin?", type: 'mcq', options: ["A. Be Prepared", "B. Know Your Opponent", "C. Listen Closely", "D. Keep Cool"], answer: "A" },
                { id: 3, text: "3. Which heading is about keeping your emotions under control?", type: 'mcq', options: ["A. Be Prepared", "B. Know Your Opponent", "C. Listen Closely", "D. Keep Cool"], answer: "D" },
                { id: 4, text: "4. Which heading is about understanding the other side of the argument?", type: 'mcq', options: ["A. Be Prepared", "B. Know Your Opponent", "C. Listen Closely", "D. Keep Cool"], answer: "B" },
                { id: 5, text: "5. Which aspect of arguing is the only one over which you have total control?", type: 'mcq', options: ["A. Your emotions", "B. Your opponent", "C. Negotiation", "D. Preparation"], answer: "D" },
                { id: 6, text: "6. What is one thing you should not do in an argument?", type: 'mcq', options: ["A. Stand on firm ground", "B. Put down your opponent's ideas", "C. Avoid becoming emotional", "D. Agree to disagree"], answer: "B" },
                { id: 7, text: "7. Each of the following is mentioned as a good way to keep cool EXCEPT", type: 'mcq', options: ["A. take a deep breath", "B. count to ten", "C. keep a calm voice", "D. feel strongly about your position"], answer: "D" },
                { id: 8, text: "8. According to the reading, why is it important to listen carefully?", type: 'mcq', options: ["A. So you can keep an open mind", "B. Because your opponent may say something ridiculous", "C. So you don't lose control of the argument", "D. Because you may get some useful information"], answer: "D" },
                { id: 9, text: "9. Which of the following is not listed as an advantage of learning to argue well?", type: 'mcq', options: ["A. It could help you in business.", "B. Others can get a chance to see you as a leader.", "C. You can learn to win every negotiation you attempt.", "D. It is a fundamental skill that can help you in other parts of your life."], answer: "C" },
                { id: 10, text: "10. The overall tone of the reading is", type: 'mcq', options: ["A. serious and practical", "B. light and silly", "C. informative and humorous", "D. entertaining and childish"], answer: "A" }
            ]
        },

        // --- PART 2: Changing World Markets ---
        {
            id: 1,
            title: "Part 2: Changing World Markets",
            passage: `
                <h3 class="passage-title">Changing World Markets</h3>
                <p>As companies try to introduce their products in other countries, they need to see the important differences among international markets. It is becoming more and more important for companies to create products and advertising strategies that fit different cultures.</p>
                <p>Consider TV advertising in the United States, for example. When someone in the U.S. watches a movie on TV, he or she might be waiting for "the good guy" to get "the bad guy", but then suddenly a TV commercial interrupts the action. <strong>[A]</strong> There is a break for three - sometimes as much as ten - minutes. <strong>[B]</strong> Eventually the commercials end, and the movie continues. However, a few minutes later - just when "the good guy" is in serious trouble - the movie is interrupted again by another set of TV commercials. People in the U.S. might think that this is the same all over the world. <strong>[C]</strong> In fact, it is not. <strong>[D]</strong> In places like France and Spain, a viewer can watch at least a half hour of a program before a commercial <b><u>interruption</u></b>.</p>
                <p>The situation in China is a completely different story. For many years, all commercial advertising was illegal in China. Government advertising was everywhere, but business advertising was nonexistent. Then Sony and other Japanese companies came along and changed things. Today, commercials are common in China, but it is important for a company not to go in overnight and start advertising right away. For example, because there are millions of people in China who don't know what a "Big Mac" is, a company would not want to rush over there and try to sell Big Macs to the Chinese. Instead, a company must plan ahead five or ten years.</p>
                <p>The case of pizza in Russia is an interesting example of introducing a product in an international market. Before the restaurant called "Pizzeria" opened there, the company first had to convince Russian people to try its product. To do this, they explained that pizza was similar to Russian vatrushka. The Russians liked it, but the restaurant was not so popular with foreign visitors because the pizza did not always have enough tomato sauce and cheese. Another problem was that if customers wanted to take the pizza home with them, the chef would not allow it. He did not want it to get cold.</p>
                <p>World markets are changing every day, and new ones are opening up all the time. Companies and advertisers have to look at the <b><u>big picture</u></b> before they start planning a marketing campaign. Companies should remember that for years in China and Russia, people had a hard time buying things. The best advertisement all was a long line in front of a store. <b><u>That</u></b> is how people knew which store was the place to go. So, business that want to expand into international markets must think about how things are changing if they expect to be successful.</p>
            `,
            questions: [
                { id: 11, text: "11. What is the main idea of this text?", type: 'mcq', options: ["A. There are certain world markets where you should not advertise.", "B. Advertising in China is different from advertising in Russia.", "C. These days most American products are easy to advertise around the world.", "D. Changing world markets require a change in advertising strategy."], answer: "D" },
                { id: 12, text: "12. In paragraph 2, the word “<b><u>interruption</u></b>” is closest in meaning to", type: 'mcq', options: ["A. correction", "B. break", "C. aid", "D. product"], answer: "B" },
                { id: 13, text: "13. What can be inferred from paragraph 2 about advertising in the U.S.?", type: 'mcq', options: ["A. American advertisements do not sell products well.", "B. Other countries should follow American advertising strategies.", "C. There is too much violence on American TV.", "D. There is too much advertising on American TV."], answer: "D" },
                { id: 14, text: "14. Which is NOT mentioned in paragraph 3 as an example of the Chinese situation?", type: 'mcq', options: ["A. Commercial advertising used to be illegal.", "B. Government advertising was nonexistent.", "C. Business advertising was not seen anywhere.", "D. The Japanese changed advertising in China."], answer: "B" },
                { id: 15, text: "15. In paragraph 4, the key to selling pizza in Russia was that", type: 'mcq', options: ["A. it was similar to vatrushka", "B. It was sold in Moscow", "C. foreign visitors loved it", "D. you could take it home"], answer: "A" },
                { id: 16, text: "16. In paragraph 5, the expression \"<b><u>big picture</u></b>\" is closest in meaning to", type: 'mcq', options: ["A. a large photo", "B. the worst situation", "C. the whole context", "D. the most important point"], answer: "C" },
                { id: 17, text: "17. Why does the author make the comment about China and Russia buying things?", type: 'mcq', options: ["A. To contrast them with other countries", "B. To remind the reader of difficult markets", "C. To give an example of how things change", "D. To explain how countries can become successful"], answer: "C" },
                { id: 18, text: "18. In paragraph 5. what does the word \"<b><u>That</u></b>\" refer to?", type: 'mcq', options: ["A. China", "B. Long line", "C. Advertisement", "D. Store"], answer: "B" },
                { id: 19, text: "19. Where would the sentence best fit: \"In many parts of the world, advertisements in the middle of a program are rare.\"", type: 'mcq', options: ["A. [A]", "B. [B]", "C. [C]", "D. [D]"], answer: "D" },
                { id: 20, text: "20. Which expresses the essential information about the pizza in Russia?", type: 'mcq', options: ["A. Even though the Russians liked Pizzeria pizza, the foreign visitors did not.", "B. Because the pizza did not have enough tomato sauce and cheese, the foreign visitors did not like it.", "C. The Russians and the foreign visitors both liked the pizza.", "D. The Russians liked the pizza, but it did not have enough sauce and cheese."], answer: "A" }
            ]
        },

        // --- PART 3: High-Tech Times ---
        {
            id: 2,
            title: "Part 3: High-Tech Times",
            passage: `
                <h3 class="passage-title">High-Tech Times</h3>
                <p><strong>Science fiction is now a reality</strong></p>
                <p>Flying cars! Robot teachers! Jet packs! Sounds like the stuff of the newest Hollywood science fiction blockbuster, right? Not anymore. Technological advances over the past 2,000 years have actually come about relatively slowly - electricity, the automobile, telecommunications, and air travel being some of the most obvious innovations of our modern times. However, since the arrival of the Internet some twenty years ago, it seems that we are suddenly moving at warp speed. Here, we take a look at some of the most exciting new technological creations of the past year and how they may just change all of our lives.</p>
                <h4>Robots teach English in South Korea</h4>
                <p>South Korea, which employs more than 30,000 foreign educators to teach English, has some new plans for its English-language classrooms. Meet the RoboTeacher. Starting in late 2009, students in several schools started learning from these brightly-colored little androids, and the results seem promising.</p>
                <p>Down the line, the government plans to introduce the RoboTeacher into more and more schools—as many as 20 over the next year—in an effort to give South Korean students a head start in English. Not surprisingly, RoboTeacher has many flesh-and-blood teachers more than a little worried. With a cost far more modest than <b><u>maintaining</u></b> a human teacher, experts say the androids could eventually make foreign English teachers pretty much redundant.</p>
                <h4>The world’s first practical jetpack?</h4>
                <p>Since the 1930s, when the first images of future transport appeared on movie screens, the jetpack has always stood out. However, with the exception of the clumsy Bell Rocket Belt, developed in the 1960s, no one has been able to make the idea “fly”. Enter New Zealand inventor Glenn Martin, who has spent nearly 30 years developing what he calls the world’s first practical jetpack - the Martin Jetpack.</p>
                <p>At first glance, the Martin Jetpack doesn’t really appear to be practical. It looks more like two leaf-blowers attached to a lawn mower engine. While the design details may still need to be worked out, the Martin Jetpack could just bridge the gap between fantasy and reality. With its 200-horsepower engine, the jetpack is supposed to be able to take its <b><u>operator</u></b> to a height of 750 meters. The inventor hopes to start sales by early 2011. But with a price tag of around $ 100,000, don’t expect to see too many people wearing <b><u>it</u></b> to school or work soon.</p>
                <h4>Flying car changes the morning commute</h4>
                <p>When the co-founders of Massachusetts-based Terrafugia, husband and wife team Carl Dietrich and Anna Mracek Dietrich, teamed up with a group of aeronautics engineers, they entered an entirely new frontier. And their invention, the Transition, could just redefine the idea of door-to-door travel. The Transition is a street-legal, airbag-and-parachute-equipped flying car—and at only $200,000, it costs less than a Lamborghini. The Transition can carry two passengers about 800 kilometers at a cruising speed of 169 km/h, and the first models will be available in 2011.</p>
            `,
            questions: [
                { id: 21, text: "21. According to the passage, advances in technology have been", type: 'mcq', options: ["A. moving at warp speed since the arrival of electricity", "B. obviously science fiction", "C. fairly slow over the past 2,000 years, until recently", "D. developed primarily for the movie industry"], answer: "C" },
                { id: 22, text: "22. Which of the following can be inferred from paragraphs 2 and 3?", type: 'mcq', options: ["A. The RoboTeacher has already demonstrated that it can help improve students’ English", "B. Foreign teachers of English are already being decreased in favor of the RoboTeacher.", "C. The RoboTeacher costs less to maintain than originally projected.", "D. Each school in South Korea will eventually have 20 RoboTeachers to use."], answer: "A" },
                { id: 23, text: "23. The word “<b><u>maintaining</u></b>” in paragraph 3 is closest in meaning to", type: 'mcq', options: ["A. managing", "B. recruiting", "C. paying", "D. assessing"], answer: "C" },
                { id: 24, text: "24. Why does the passage say that the Martin Jetpack doesn’t appear to be practical?", type: 'mcq', options: ["A. It’s made out of leaf-blowers and a lawn mower engine.", "B. The design doesn’t look very sophisticated at the moment.", "C. It doesn’t really fly yet.", "D. It was created in the 1960s."], answer: "B" },
                { id: 25, text: "25. The word “<b><u>operator</u></b>” in paragraph 5 is closest in meaning to", type: 'mcq', options: ["A. inventor", "B. user", "C. engineer", "D. designer"], answer: "B" },
                { id: 26, text: "26. The Martin Jetpack can", type: 'mcq', options: ["A. travel a distance of 750 meters", "B. carry two passengers at a time", "C. be purchased for about $100,000", "D. travel al up to 200 km/h"], answer: "C" },
                { id: 27, text: "27. The word “<b><u>it</u></b>” in paragraph 5 refers to", type: 'mcq', options: ["A. jetpack", "B. operator", "C. inventor", "D. price tag"], answer: "A" },
                { id: 28, text: "28. All of the following is true about the Transition EXCEPT", type: 'mcq', options: ["A. it can carry two passengers at a time.", "B. it has both airbags and parachutes.", "C. it costs less than a Lamborghini.", "D. it currently goes about 800 km/h."], answer: "D" },
                { id: 29, text: "29. The purpose of the reading is most likely", type: 'mcq', options: ["A. to compare newer technology with older science fiction", "B. to give readers interesting information about new technological products", "C. to persuade readers to buy one of the products featured", "D. to inform readers about upcoming changes to certain types of careers"], answer: "B" },
                { id: 30, text: "30. The overall tone of this reading is", type: 'mcq', options: ["A. scientific and technical", "B. academic and serious", "C. light and informative", "D. entertaining and silly"], answer: "C" }
            ]
        },

        // --- PART 4: The Challenge of Technology and Equity ---
        {
            id: 3,
            title: "Part 4: The Challenge of Technology and Equity",
            passage: `
                <h3 class="passage-title">The Challenge of Technology and Equity</h3>
                <p>Information technology is influencing the way many of US live and work today. <b><u>Although the number of Internet users is growing exponentially each year, most of the world's population does not have access to computers or the Internet.</u></b> Only 6 percent of the population in developing countries are connected to telephones. Although more than 94 percent of U.S. households have a telephone, only 42 percent have personal computers and 26 percent have Internet access. The lack of what most of US would consider a basic communications necessity - the telephone - does not occur just in developing nations. On some Native American reservations only 60 percent of the residents have a telephone.</p>
                <p>Who has Internet access? Fifty percent of the children in urban households with an income over $75,000 have Internet access, compared with 2 percent of the children in low-income, rural households. Nearly half of college-educated people have Internet access, compared to 6 percent of those with only some high school education. Forty percent of households with two parents have access; 15 percent of female, single-parent households do. Thirty percent of white households, 11 percent of black households, and 13 percent of Hispanic households have access. Teens and children are the two fastest-growing segments of Internet users. The <b><u>digital divide</u></b> between the populations who have access to the Internet and information technology tools is based on income, race, education, household type, and geographic location. Only 16 percent of the rural poor, rural and central city minorities, young householders, and single-parent female households are connected.</p>
                <p>Another problem that exacerbates these disparities is that African-Americans, Hispanics, and Native Americans hold few of the jobs in information technology. Women hold about 20 percent of these jobs and are receiving fewer than 30 percent of the computer science degrees. The result is that women and members of the most oppressed ethnic groups are not eligible for the jobs with the highest salaries at graduation. Baccalaureate candidates with degrees in computer science were offered the highest salaries of all new college graduates in 1998 at $44,949.</p>
                <p>Do similar disparities exist in schools? <strong>[A]</strong> More than 90 percent of all schools in the country are wired with at least one Internet connection. <strong>[B]</strong> The number of classrooms with Internet connections differs by the income level of students. Using the percentage of students who are eligible for free lunches at a school to determine income level, we see that nearly twice as many of the schools with more affluent students have wired classrooms as <b><u>those</u></b> with high <b><u>concentrations</u></b> of low-income students. <strong>[C]</strong></p>
                <p>Access to computers and the Internet will be important in reducing disparities between groups. <strong>[D]</strong> It will require greater equality across diverse groups whose members develop knowledge and skills in computer and information technologies. If computers and the Internet are to be used to promote equality, they will have to become accessible to populations that cannot currently afford the equipment which needs to be updated every three years or so. However, access alone is not enough. Students will have to be interacting with the technology in authentic settings. As technology becomes a tool for learning in almost all courses taken by students, it will be seen as a means to an end rather than an end in itself.</p>
            `,
            questions: [
                { id: 31, text: "31. Why does the author mention the telephone in paragraph 1?", type: 'mcq', options: ["A. To demonstrate that even technology like the telephone is not available to all", "B. To argue that basic telephone service is a first step to using the Internet", "C. To contrast the absence of telephone usage with that of Internet usage", "D. To describe the development of communications from telephone to Internet"], answer: "A" },
                { id: 32, text: "32. Which of the sentences below best expresses the information of the <b><u>boldfaced sentence</u></b> in paragraph 1?", type: 'mcq', options: ["A. Most of the people in the world use the Internet now because the number of computers has been increasing every year.", "B. The number of people who use computers and the Internet is increasing every year, but most people in the world still do not have connections.", "C. The number of computers that can make the Internet available to most of the people in the world is not increasing fast enough.", "D. The Internet is available to most of the people in the world, even though they don't have their own computer terminals."], answer: "B" },
                { id: 33, text: "33. Based on the information in paragraph 2, which of the following best explains the term ‘<b><u>digital divide</u></b>’?", type: 'mcq', options: ["A. The number of Internet users in developing nations", "B. The disparity in the opportunity to use the Internet", "C. Differences in socioeconomic levels among Internet users", "D. Segments of the population with Internet access"], answer: "B" },
                { id: 34, text: "34. Why does the author give details about the percentages of Internet users in paragraph 2?", type: 'mcq', options: ["A. To prove that there are differences in opportunities among social groups", "B. To argue for more Internet connections at all levels of society", "C. To suggest that improvements in Internet access are beginning to take place", "D. To explain why many people have Internet connections now"], answer: "A" },
                { id: 35, text: "35. According to paragraph 2, which of the following households would be least likely to have access to the Internet?", type: 'mcq', options: ["A. A household with one parent", "B. A black household", "C. A Hispanic household", "D. A household with both parents"], answer: "A" },
                { id: 36, text: "36. The word “<b><u>those</u></b>” in paragraph 4 refers to", type: 'mcq', options: ["A. classrooms", "B. students", "C. schools", "D. concentrations"], answer: "C" },
                { id: 37, text: "37. According to paragraph 3, why are fewer women and minorities employed in the field of computer technology?", type: 'mcq', options: ["A. They are not admitted to the degree programs.", "B. They do not possess the educational qualifications.", "C. They do not have an interest in technology.", "D. They prefer training for jobs with higher salaries."], answer: "B" },
                { id: 38, text: "38. The word “<b><u>concentrations</u></b>” in paragraph 4 is closest in meaning to", type: 'mcq', options: ["A. protections", "B. numbers", "C. confidence", "D. support"], answer: "B" },
                { id: 39, text: "39. What can be inferred from paragraph 5 about Internet access?", type: 'mcq', options: ["A. Better computers need to be designed.", "B. Schools should provide newer computers for students", "C. The cost of replacing equipment is a problem.", "D. Technology will be more helpful in three years."], answer: "C" },
                { id: 40, text: "40. Where could the sentence best be added: \"Thus, the students who are most unlikely to have access at home also do not have access in their schools, increasing the divide between groups even further.\"", type: 'mcq', options: ["A. [A]", "B. [B]", "C. [C]", "D. [D]"], answer: "C" }
            ]
        }
    ];

    let currentPassageIndex = 0;
    let userAnswers = {}; 

    function renderInterface() {
        const data = testData[currentPassageIndex];
        
        const tabs = document.querySelectorAll('.tab-btn');
        if (tabs.length > 0) {
            tabs.forEach((btn, idx) => {
                if (idx === currentPassageIndex) btn.classList.add('active');
                else btn.classList.remove('active');
            });
        }

        const passageDiv = document.getElementById('passage-content');
        passageDiv.innerHTML = data.passage;

        const questionArea = document.getElementById('question-area');
        questionArea.innerHTML = ''; 

        data.questions.forEach((q) => {
            let html = `<div class="question-item" id="q-${q.id}">
                <div class="question-text">${q.text}</div>
                <div class="options-list">`;

            q.options.forEach((opt, idx) => {
                const val = ["A", "B", "C", "D"][idx];
                const isSelected = userAnswers[q.id] === val ? 'selected' : '';
                html += `<div class="option ${isSelected}" onclick="selectAnswer(${q.id}, '${val}')">${opt}</div>`;
            });

            html += `</div></div>`;
            questionArea.innerHTML += html;
        });

        // YÊU CẦU 3: Nút Nộp bài chỉ xuất hiện ở Part 4
        const submitBtn = document.getElementById('submit-btn');
        if (submitBtn) {
            // Part 4 là phần tử có index = 3 trong mảng testData
            if (currentPassageIndex === 3) {
                submitBtn.classList.remove('hidden');
            } else {
                submitBtn.classList.add('hidden');
            }
        }
    }

    window.switchPassage = (index) => {
        if (index < testData.length) {
            currentPassageIndex = index;
            renderInterface();
        }
    };

    window.selectAnswer = (qId, val) => {
        userAnswers[qId] = val;
        renderInterface(); 
    };

    // === YÊU CẦU 2: 60 PHÚT VÀ CẬP NHẬT NGAY LẬP TỨC ===
    let totalSeconds = 60 * 60; // 60 phút
    const timerDisplay = document.getElementById('timer-display');

    // Hàm cập nhật giao diện đồng hồ
    function updateTimerDisplay() {
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        if (timerDisplay) timerDisplay.textContent = `${m}:${s}`;
    }

    // Gọi 1 lần ngay lập tức để hiển thị 60:00 (không chờ 1s)
    updateTimerDisplay();

    const timerInterval = setInterval(() => {
        if(totalSeconds <= 0) {
            clearInterval(timerInterval);
            alert("Time's up!");
            return;
        }
        totalSeconds--;
        updateTimerDisplay();
    }, 1000);

    // --- NỘP BÀI ---
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (!confirm("Are you sure you want to submit?")) return;

            let score = 0;
            let totalQuestions = 0;

            testData.forEach(part => {
                part.questions.forEach(q => {
                    totalQuestions++;
                    if (userAnswers[q.id] === q.answer) {
                        score++;
                    }
                    
                    const qDiv = document.getElementById(`q-${q.id}`);
                    if(qDiv) {
                        const options = qDiv.querySelectorAll('.option');
                        options.forEach((optDiv, idx) => {
                            const val = ["A", "B", "C", "D"][idx];
                            optDiv.classList.remove('correct-answer', 'incorrect-answer');
                            if (val === q.answer) optDiv.classList.add('correct-answer');
                            if (userAnswers[q.id] === val && val !== q.answer) optDiv.classList.add('incorrect-answer');
                        });
                    }
                });
            });
            alert(`You scored: ${score} / ${totalQuestions}`);
        });
    }

    renderInterface();
});