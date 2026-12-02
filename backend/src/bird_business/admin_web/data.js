"use strict";

const directoryViews = {calendar:"日历影像", overview:"数据总览", users:"用户目录", groups:"群聊", publications:"发布记录", review:"社区审核"};
const hints = {users:"昵称、账号或用户编号", groups:"群名称或群编号", publications:"标题或发布编号"};
const visibility = {public:"公开", friends:"好友", private:"仅自己", everyone:"所有人"};

function showPages(result) {
  state.page = result.page;
  get("pages").hidden = result.pages < 2;
  get("page").textContent = `${result.page} / ${result.pages}`;
  get("prev").disabled = result.page === 1;
  get("next").disabled = result.page === result.pages;
}

function prepareView() {
  get("section-title").textContent = directoryViews[state.view];
  for (const entry of get("sections").querySelectorAll("button")) {
    if (entry.dataset.view === state.view) entry.setAttribute("aria-current","page");
    else entry.removeAttribute("aria-current");
  }
  get("search").hidden = !hints[state.view] || Boolean(state.room);
  get("keyword").placeholder = hints[state.view] || "";
  get("tabs").replaceChildren();
  get("queue-title").textContent = "";
  get("list").replaceChildren(element("p","正在读取…","meta"));
  get("pages").hidden = true;
}

function openView(view) {
  Object.assign(state, {view, page:1, query:"", room:"", table:""});
  get("keyword").value = "";
  notice("");
  void refresh();
}

function showOverview(tables) {
  const cards = element("div","","metrics");
  const links = {members:"users",bird_groups:"groups",publications:"publications"};
  for (const [table,view] of Object.entries(links)) {
    const item = tables.find(entry=>entry.name === table);
    if (!item) continue;
    const tile = button("",()=>openView(view),"metric");
    tile.append(element("span",item.label),element("strong",item.count.toLocaleString("zh-CN")));
    cards.append(tile);
  }
  const grid = element("div","","inventory");
  for (const item of tables) {
    const section = {members:"users",profiles:"users",bird_groups:"groups",group_members:"groups",group_messages:"groups",publications:"publications"}[item.name];
    const row = section ? button("",()=>openView(section),"inventory-row") : item.browse ?
      button("",()=>{state.table=item.name;state.page=1;void refresh();},"inventory-row") : element("div","","inventory-row");
    const label = element("div",item.label);
    label.append(element("small",item.name));
    row.append(label,element("strong",item.count.toLocaleString("zh-CN")));
    grid.append(row);
  }
  get("list").replaceChildren(cards,element("h2",`业务库 · ${tables.length} 张表`),grid);
}

function dateLabel(value) {
  return value ? new Date(value).toLocaleString("zh-CN",{timeZone:"Asia/Shanghai",hour12:false}) : "";
}

function directoryCard(title, id, lines) {
  const node = element("article");
  node.append(element("h3",title),element("div",id,"record-id"));
  for (const line of lines.filter(Boolean)) node.append(element("p",line));
  return node;
}

function openGroup(room, detail) {
  if (!state.room) state.groupPage = state.page;
  Object.assign(state, {room,detail,page:1});
  notice("");
  void refresh();
}

function directoryItem(item) {
  if (state.view === "users") {
    return directoryCard(item.nickname || "尚未设置资料",item.id,[item.handle && "账号 @"+item.handle,item.bio,
      `已加入 ${item.rooms} 个群`,item.handle && `搜索可见：${item.discoverable ? "是" : "否"}　私信：${visibility[item.dm]}　收藏：${visibility[item.bookmarks]}`]);
  }
  if (state.view === "publications") {
    return directoryCard(item.title || item.species || "无标题",item.id,[
      `${item.channel === "map" ? "地图鸟讯" : "讨论帖"} · ${results[item.status] || ({pending:"待审",withdrawn:"已撤回"})[item.status] || item.status}`,
      [item.author,item.species,dateLabel(item.created)].filter(Boolean).join(" · ")]);
  }
  if (!state.room) {
    const node = directoryCard(item.name,item.id,[`群主 ${item.nickname || item.owner}`,`已加入 ${item.members} 人 · ${item.messages} 条消息`,dateLabel(item.created)]);
    node.append(button("查看群聊",()=>openGroup(item.id,"members")));
    return node;
  }
  if (state.detail === "members") {
    const role = item.state === "invited" ? "待接受邀请" : "已加入";
    return directoryCard(item.nickname || "未设置昵称",item.id,[item.handle && "@"+item.handle,role,dateLabel(item.joined)]);
  }
  return directoryCard(item.nickname || item.sender,item.sender,[dateLabel(item.created),item.body]);
}

async function refreshDirectory(version) {
  if (state.view === "overview" && state.table) {
    const result = await api(`data/tables/${encodeURIComponent(state.table)}?page=${state.page}`);
    if (version !== state.version) return;
    get("tabs").append(button("← 数据总览",()=>openView("overview")));
    get("queue-title").textContent = `${result.label} · ${result.total} 条`;
    const fields = {id:"编号",owner:"用户编号",created:"创建时间",created_at:"创建时间",observation_id:"观察编号",source:"来源",common_name_zh:"中文名",species_id:"鸟种编号",species:"鸟种",channels:"发布渠道",name:"中文名",scientific:"学名",english:"英文名",family:"科",checked:"检查时间",post:"帖子",result:"鉴定结果",updated:"更新时间",sighting:"观察",reply:"回复",status:"状态",body:"内容",target:"对象",reviewer:"审核人",reason:"原因"};
    get("list").replaceChildren(...result.items.map(item=>{
      const entry = element("article");
      for (const [key,value] of Object.entries(item)) entry.append(element("p",`${fields[key] || key}　${value ?? '—'}`));
      return entry;
    }));
    if (!result.total) get("list").append(element("div","当前没有记录。","empty"));
    showPages(result);
    return;
  }
  if (state.view === "overview") {
    const result = await api("data/overview");
    if (version === state.version) showOverview(result.tables);
    return;
  }
  const path = state.room ? `groups/${encodeURIComponent(state.room)}/${state.detail}` : state.view;
  const params = new URLSearchParams({page:state.page});
  if (!state.room && state.query) params.set("q",state.query);
  const result = await api(`data/${path}?${params}`);
  if (version !== state.version) return;
  if (result.group) {
    get("tabs").append(button("← 群聊列表",()=>{state.room="";state.page=state.groupPage;void refresh();}));
    for (const [section,label] of [["members","群成员"],["messages","群消息"]]) {
      const entry = button(label,()=>openGroup(state.room,section));
      if (section === state.detail) entry.setAttribute("aria-current","page");
      get("tabs").append(entry);
    }
  }
  get("queue-title").textContent = `${result.group ? result.group.name+" · " : ""}共 ${result.total} 条`;
  get("list").replaceChildren(...result.items.map(directoryItem));
  if (!result.items.length) get("list").append(element("div","没有符合条件的记录。","empty"));
  showPages(result);
}

document.getElementById("sections").addEventListener("click",event=>{
  const view = event.target.closest("button")?.dataset.view;
  if (view) openView(view);
});
document.getElementById("search").addEventListener("submit",event=>{
  event.preventDefault();
  state.query = get("keyword").value.trim();
  state.page = 1;
  notice("");
  void refresh();
});


function calendarForm(item) {
  const form = element("form", "", "calendar-form");
  const fields = [["title","影像标题",60],["caption","画面说明（保留真实拍摄时间）",160],["credit","摄影者 / 来源署名",160],["source","来源页面 HTTPS 链接",500],["license","许可名称或授权范围",240],["months","适用月份：如 1,2,12；留空全年",35]];
  for (const [name,title,limit] of fields) {
    const label = element("label",title), input = element("input");
    input.name = name; input.maxLength = limit; input.value = name === "months" ? (item?.months || []).join(",") : item?.[name] || "";
    input.required = !["caption","months"].includes(name);
    if (name === "source") input.type = "url";
    label.append(input); form.append(label);
  }
  if (!item) {
    const label=element("label","照片 · JPEG / PNG / WebP，最多 8 MiB"),file=element("input");
    file.type="file";file.name="photo";file.accept="image/jpeg,image/png,image/webp";file.required=true;label.append(file);form.append(label);
  }
  const publishLabel=element("label","向小程序发布"),checkbox=element("input");checkbox.type="checkbox";checkbox.name="published";checkbox.checked=!!item?.published;publishLabel.append(checkbox);form.append(publishLabel);
  const submit=element("button",item?"保存影像资料":"上传影像","primary");submit.type="submit";form.append(submit);
  form.addEventListener("submit",async event=>{
    event.preventDefault();submit.disabled=true;notice("");
    try {
      const metadata=Object.fromEntries(fields.map(([name])=>[name,form.elements[name].value.trim()]));
      const monthText=metadata.months; metadata.months=monthText?monthText.split(/[,，\s]+/).map(Number):[];metadata.published=checkbox.checked;
      if (metadata.months.some(value=>!Number.isInteger(value)||value<1||value>12)) throw new Error("适用月份请填写 1–12，用逗号分隔。");
      if (item) await api("calendar-backgrounds/"+encodeURIComponent(item.id),metadata);
      else {const file=form.elements.photo.files[0];if(!file||file.size>8*1024*1024)throw new Error("请选择不超过 8 MiB 的照片。");const body=new FormData();body.append("metadata",JSON.stringify(metadata));body.append("file",file);await api("calendar-backgrounds",body);}
      await refresh();notice("影像库已保存，小程序将在下次更新影像库时读取。");
    } catch(error){notice(error.message);} finally {submit.disabled=false;}
  });return form;
}
async function refreshCalendar(version) {
  const result=await api("calendar-backgrounds");if(version!==state.version)return;
  const create=element("details");create.append(element("summary","＋ 添加日历影像"),calendarForm());
  const nodes=result.items.map(item=>{
    const card=element("article"),image=element("img");image.src=item.image;image.alt=item.title;image.loading="lazy";image.className="calendar-preview";
    const details=element("details");details.append(element("summary",item.published?"已发布 · 编辑 / 下架":"未发布 · 编辑 / 发布"),calendarForm(item));
    const remove=button("移除影像",async()=>{if(!confirm("确定移除此日历影像？小程序可改用其他影像。"))return;remove.disabled=true;try{await api("calendar-backgrounds/"+encodeURIComponent(item.id),{},"DELETE");await refresh();}catch(error){notice(error.message);remove.disabled=false;}},"danger");
    card.append(element("h3",item.title),image,element("p",item.credit,"meta"),details,remove);return card;
  });
  get("list").replaceChildren(element("p","仅上传已取得小程序展示与缩放裁切许可的照片。此图库不读取用户观察原图；最多 60 张。","meta"),create,...nodes);
}
