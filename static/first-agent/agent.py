from ollama import generate


def check(title):
    books = {"小王子": "已借出", "西游记": "可借"}
    return books.get(title, "没收录")


goal = input("你想借什么书？")
notes = ""

for turn in range(3):
    prompt = f"""读者说：{goal}
查询记录：
{notes}
请根据要求和记录，决定下一步。
要查书就只写一本书的名字，不加书名号。
已经满足要求，或想查的书都查过了，就只写“结束”。
下一步："""

    reply = generate(model="qwen3:4b", prompt=prompt, think=False)
    action = reply.response.strip()
    if action == "结束":
        break

    title = action.strip("《》")
    result = check(title)
    line = f"《{title}》{result}"
    print(line)
    notes = notes + line + "\n"

print("查询结束。")
