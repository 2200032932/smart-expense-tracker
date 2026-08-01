document
.getElementById("backBtn")
.onclick=()=>{

    window.location.href="/app";

}

async function loadAnalysis(){

    const response=await fetch("/api/expenses");

    const result=await response.json();

    const expenses=result.data;

    let total=0;

    const categoryTotals={};

    expenses.forEach(expense=>{

        total+=expense.amount;

        if(categoryTotals[expense.category]){

            categoryTotals[expense.category]+=expense.amount;

        }

        else{

            categoryTotals[expense.category]=expense.amount;

        }

    });

    document.getElementById("totalExpense").innerHTML=
        "₹"+total.toFixed(2);

    const tbody=document.querySelector("#categoryTable tbody");

    tbody.innerHTML="";

    Object.entries(categoryTotals).forEach(([category,amount])=>{

        tbody.innerHTML+=`

        <tr>

            <td>${category}</td>

            <td>₹${amount.toFixed(2)}</td>

        </tr>

        `;

    });

    createChart(categoryTotals);

}

function createChart(categoryTotals){

    const labels=Object.keys(categoryTotals);

    const data=Object.values(categoryTotals);

    new Chart(

        document.getElementById("expenseChart"),

        {

            type:"bar",

            data:{

                labels:labels,

                datasets:[{

                    label:"Expenses",

                    data:data,

                    borderWidth:1

                }]

            },

            options:{

                responsive:true,

                scales:{

                    y:{

                        beginAtZero:true

                    }

                }

            }

        }

    );

}

loadAnalysis();