import {test,expect} from "@playwright/test"

test("simple api get", async({page,request,browser,context,baseURL,browserName})=>{
  // const brwser = await chromium.lanuch();
  // const context= browser.newContext()
  // const page = context.newPage()
  await page.goto
    const response = await request.get("https://jsonplaceholder.typicode.com/posts")
    const data = await response.json()
    await expect(response.status()).toBe(200)
    await console.log(data);
    // await data.forEach(post=>{
    //     if(post.id==4){
    //         console.log(post.title)
    //     }
    // })
    const data1= data.filter(post=>post.id===10)
    console.log(data1[0].title)
})

test("simple post api", async ({ request }) => {
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: {
        userId: 1010,
        id: 100,
        title: "simple",
        body: "santhosh mayilsamy"
      }
    }
  );

  // Check status
  expect(response.status()).toBe(201);

  // Parse JSON
  const data = await response.json();

  // Access existing fields
  console.log("Title:", data.title); // simple
  console.log("Body:", data.body);   // santhosh mayilsamy
  console.log("UserId:", data.userId); // 1010
  console.log("ID:", data.id);       // 100
});