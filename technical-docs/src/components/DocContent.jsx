export function DocContent() {
    return (
      <main id="content">
        <hr />
        <h2 id="t-ng-quan">Tổng Quan</h2>
      <p>
        <strong>VNASelf</strong> là một hệ thống multi-agent thông minh được thiết kế để trợ giúp người dùng trong nhiều lĩnh vực khác nhau như quản lý lịch, tài chính cá nhân, ghi chú, và tìm kiếm web. Hệ thống sử dụng kiến trúc LangGraph để điều phối các agent chuyên biệt, mỗi agent có khả năng xử lý các loại yêu cầu cụ thể.
      </p>
      <h3 id="c-ng-ngh-s-d-ng">Công cụ đã sử dụng để build</h3>
      <p><strong>Backend:</strong></p>
      <ul>
        <li>Python 3.8+</li>
        <li>FastAPI (API framework)</li>
        <li>LangChain &amp; LangGraph (LLM orchestration)</li>
        <li>OpenAI GPT-4o/GPT-4o-mini</li>
        <li>SQLAlchemy (ORM)</li>
        <li>Neon Database (PostgreSQL)</li>
        <li>MCP (Model Context Protocol)</li>
      </ul>
      <p><strong>Frontend:</strong></p>
      <ul>
        <li>React 18</li>
        <li>Vite (build tool)</li>
        <li>Chart.js (data visualization)</li>
        <li>CSS3 (styling)</li>
      </ul>
      <hr />
      <h2 id="ki-n-tr-c-h-th-ng">Kiến Trúc Hệ Thống</h2>
      <div style={{display:'flex', justifyContent:'center', margin:'2em 0'}}>
        <pre style={{fontSize:'1.04em', textAlign:'center', background:'#17181a', color:'#ffe082', border:'none', boxShadow:'none'}}>{`┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────────┐  │
│  │   ChatApp    │  │ Conversation │  │   AgentList        │  │
│  │              │  │     List     │  │                     │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬──────────┘  │
│         │                 │                      │              │
│         └─────────────────┴──────────────────────┘              │
└───────────────────────────────┬─────────────────────────────────┘
                                │ HTTP/WebSocket
                                │
┌───────────────────────────────▼─────────────────────────────────┐
│                    Backend API (FastAPI)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │              backend_api.py                               │  │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────────────┐   │  │
│  │  │  /api/chat │  │  /api/chat │  │  /api/finance/*  │   │  │
│  │  │            │  │  /history  │  │  /api/conversations│   │  │
│  │  └─────┬──────┘  └─────┬──────┘  └──────────────────┘   │  │
│  └────────┼────────────────┼─────────────────────────────────┘  │
└───────────┼────────────────┼────────────────────────────────────┘
            │                │
┌───────────▼────────────────▼───────────────────────────────────┐
│              Multi-Agent System (LangGraph)                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Supervisor Agent                       │  │
│  │  ┌────────────────────────────────────────────────────┐   │  │
│  │  │           Tool Router & Selector                   │   │  │
│  │  └────────────────────────────────────────────────────┘   │  │
│  └────┬─────────┬──────────┬──────────┬───────────────────┘   │
│       │         │          │          │                        │
│  ┌────▼────┐┌───▼───┐┌─────▼────┐┌───▼─────┐                │
│  │Calendar ││Finance││  Search  ││  Note   │                │
│  │ Agent   ││ Agent ││  Agent   ││ Agent   │                │
│  │         ││       ││          ││         │                │
│  └────┬────┘└───┬───┘└─────┬────┘└───┬─────┘                │
│       │         │          │          │                        │
│  ┌────▼─────────▼──────────▼──────────▼──────────────┐        │
│  │                   Tools Layer                      │        │
│  │  - MCP Calendar Tools                             │        │
│  │  - Finance Management Tools                       │        │
│  │  - Tavily Search Tools                            │        │
│  │  - Note Management Tools                          │        │
│  └────────────────────┬───────────────────────────────┘        │
└───────────────────────┼────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┬───────────────┐
        │               │               │               │
┌───────▼────┐  ┌───────▼────┐  ┌──────▼─────┐  ┌──────▼─────┐
│ MCP Service│  │  Payment   │  │   Note     │  │Conversation│
│  (Google   │  │  Service   │  │  Service   │  │  Service   │
│  Calendar) │  └────────────┘  └────────────┘  └────────────┘
└────────────┘
                        │
        ┌───────────────┼──────────────────┐
        │               │                  │
┌───────▼────┐  ┌───────▼────┐    ┌───────▼────┐
│Neon DB     │  │Google API  │    │Tavily API  │
│(PostgreSQL)│  │(Calendar)  │    │  (Search)  │
└────────────┘  └────────────┘    └────────────┘`}</pre>
      </div>
      <hr />
      {/* Backend Section */}
      <h2 id="backend">Backend</h2>
      <h3 id="c-u-tr-c-th-m-c-backend">Cấu Trúc Thư Mục Backend</h3>
      <pre>{`backend/
├── agents/                      # Agent implementations
│   ├── __init__.py
│   ├── base_agent.py           # Base class cho tất cả agents
│   ├── supervisor_agent.py     # Supervisor agent điều phối
│   ├── calendar_agent.py       # Calendar management agent
│   ├── finance_agent.py        # Financial management agent
│   ├── search_agent.py         # Web search agent
│   └── note_agent.py           # Note management agent
├── core/                        # Core system components
│   ├── __init__.py
│   ├── multi_agent_system.py   # Multi-agent orchestrator
│   └── state_manager.py        # State & memory management
├── models/                      # Data models (SQLAlchemy)
│   ├── __init__.py
│   ├── conversation.py         # Conversation model
│   ├── payment_history.py      # Payment/expense model
│   ├── note.py                 # Note model
│   └── chat_history.py         # Chat history model
├── services/                    # Business logic services
│   ├── __init__.py
│   ├── mcp_service.py          # MCP client service
│   ├── conversation_service.py # Conversation CRUD
│   ├── payment_history_service.py # Payment CRUD
│   ├── note_service.py         # Note CRUD
│   ├── chat_history_service.py # Chat history service
│   ├── conversation_title_service.py # Title generation
│   └── per_conversation_storage_service.py # Message storage
├── server/                      # Additional server components
│   └── calendar_server.py      # MCP calendar server
├── visualization/              # Graph visualization
│   └── graph.py                # LangGraph visualization
├── tests/                      # Test files
├── scripts/                    # Utility scripts
├── backend_api.py             # Main FastAPI application
├── main.py                    # Entry point
├── config.py                  # Configuration
└── requirements.txt           # Python dependencies`}</pre>
      <hr />
      <h3 id="c-c-file-ch-nh-backend">Các File Chính Backend</h3>
      <h4 id="1-backend_api-py-main-fastapi-application">1. <code>backend_api.py</code> - Main FastAPI Application</h4>
      <p><strong>Chức năng:</strong> Entry point chính của backend API, cung cấp các HTTP endpoints cho frontend.</p>
      <p><strong>Điểm quan trọng:</strong></p>
      <ul>
        <li><strong>FastAPI Application:</strong> Khởi tạo và cấu hình FastAPI app với CORS middleware</li>
        <li><strong>Lifespan Management:</strong> Quản lý vòng đời startup/shutdown của app</li>
        <li><strong>Global Services:</strong> Khởi tạo MultiAgentSystem và các services (conversation, payment, note)</li>
        <li><strong>API Endpoints:</strong></li>
      </ul>
      <ul style={{marginLeft: '1.5em', marginBottom: '1.5em'}}>
        <li> <code>POST /api/chat</code> - Xử lý tin nhắn chat </li>
        <li> <code>GET /api/chat/history/{"{thread_id}"}</code> - Lấy lịch sử chat </li>
        <li> <code>GET /api/chat/threads/{"{user_id}"}</code> - Lấy danh sách conversation threads </li>
        <li> <code>DELETE /api/chat/threads/{"{thread_id}"}</code> - Xóa thread </li>
        <li> <code>GET /api/finance/timeseries</code> - Time series data cho biểu đồ </li>
        <li> <code>GET /api/finance/forecast</code> - Dự báo chi tiêu </li>
        <li> <code>GET /api/finance/chart/spending</code> - Biểu đồ chi tiêu </li>
        <li> <code>GET /api/finance/chart/forecast</code> - Biểu đồ dự báo </li>
        <li> <code>GET /api/conversations/{"{user_id}"}</code> - Lấy conversations của user </li>
        <li> <code>GET /api/conversations/{"{user_id}"}/{"{thread_id}"}</code> - Lấy conversation cụ thể </li>
        <li> <code>PUT /api/conversations/{"{user_id}"}/{"{thread_id}"}</code> - Cập nhật conversation </li>
        <li> <code>DELETE /api/conversations/{"{user_id}"}/{"{thread_id}"}</code> - Xóa conversation </li>
        <li> <code>POST /api/accounts/save</code> - Lưu account </li>
        <li> <code>GET /api/accounts</code> - Lấy danh sách accounts </li>
        <li> <code>DELETE /api/accounts/{"{email}"}</code> - Xóa account </li>
        <li> <code>WebSocket /ws/{"{client_id}"}</code> - WebSocket endpoint cho real-time chat </li>
    </ul>

    <li><strong>Pydantic Models:</strong></li>
        <ul style={{marginLeft: '1.5em', marginBottom: '1.5em'}}>
            <li> <code>ChatMessage</code> - Input cho /api/chat </li>
            <li> <code>TimeSeriesResponse</code>,<code>ForecastResponse</code> - Response cho finance chart </li>
            <li> <code>ChatHistory</code> - Lịch sử chat </li>
            <li> <code>ConversationData</code> - Conversation models </li>
            <li> <code>AccountData</code> - Account model </li>          
        </ul>
            
    <li><strong>Processing Flow:</strong></li>
        <ul style={{ marginLeft: '1.5em', marginBottom: '1.5em' }}>
          <li><strong>Processing Flow:</strong></li>
          <pre>
            <code>
        {`User Request → FastAPI Endpoint → MultiAgentSystem.process_message()
        → Agents (Supervisor → Specialized Agent) → Tools → Services → Database
        → Response → User`}
            </code>
          </pre>
        </ul>
    
      <h4 id="2-backend_api-py-main-fastapi-application">2. <code>core/multi_agent_system.py</code> - Multi-Agent Orchestrator</h4>
      <p><strong>Chức năng:</strong>Điều phối toàn bộ hệ thống multi-agent, xây dựng và quản lý LangGraph.</p>
      <p><strong>Classes và Methods:</strong></p>
        <ul style={{ marginLeft: '1.5em', marginBottom: '1.5em' }}>
          <li><code>__init__(model_name)</code> - Khởi tạo với LLM model, tạo tất cả agents và services</li>
          <li><code>initialize()</code> - Khởi tạo song song tất cả services và agents</li>
          <li><code>_build_graph</code> - Xây dựng LangGraph với nodes và edges</li>
          <li><code>process_message(message, thread_id, user_id, model_name, locale)</code> - Xử lý message qua graph</li>
          <li><code>get_all_conversation_messages(thread_id)</code> - Lấy tất cả messages (không pagination)</li>
          <li><code>get_user_threads(user_id)</code> - Lấy thread IDs của user</li>
          <li><code>delete_thread(thread_id)</code> - Xóa conversation thread</li>
          <li><code>chat_interactive(user_id)</code> - Chế độ tương tác CLI</li>
          <li><code>run_examples()</code> - Chạy ví dụ minh họa</li>
          <li><code>close()</code> - Dọn dẹp tài nguyên, đóng kết nối</li>
        </ul>
    <li><strong>Langgraph Structure:</strong></li>
        <ul style={{ marginLeft: '1.5em', marginBottom: '1.5em' }}>
          <li><strong>Processing Flow:</strong></li>
          <pre>
            <code>
        {`START → supervisor → tools → supervisor → END
         ^                        |
         └────────────────────────┘`}
            </code>
          </pre>
        </ul>

    <li><strong>State Management:</strong></li>
    <ul>
      <li>Sử dụng <code>MessageState</code> từ Langgraph</li>
      <li>Sử dụng <code>StateManager</code>  quản lý thread IDs và memory</li>
      <li>Sử dụng <code>MemorySaver</code>  để agent nhớ nội dung hội thoại</li>

    </ul>
<h4 id="agent-initialization-flow">Agent Initialization Flow</h4>
<pre style={{ background: '#1e1e1e', color: '#dcdcdc', padding: '1em', borderRadius: '8px', overflowX: 'auto' }}>
  <code>
{`MultiAgentSystem.__init__()
  ↓
self.calendar_agent = CalendarAgent(...)
self.finance_agent = FinanceAgent(...)
self.search_agent = SearchAgent(...)
self.note_agent = NoteAgent(...)
self.supervisor_agent = SupervisorAgent(...)
  ↓
MultiAgentSystem.initialize()
  ↓
await asyncio.gather(
  logs_service.initialize(),
  conversation_service.initialize(),
  payment_service.initialize(),
  note_service.initialize(),
  mcp_service.initialize()
)
  ↓
await supervisor_agent.initialize()
  ↓
await _build_graph()`}
  </code>
</pre>

<h4 id="state-manager">3. <code>core/state_manager.py</code> - State Manager</h4>
<p><strong>Chức năng:</strong> Quản lý state và memory cho multi-agent system.</p>

<p><strong>Classes:</strong></p>
<ul style={{ marginLeft: '1.5em', marginBottom: '1.5em' }}>
  <li><code>Class StateManager</code></li>
  <ul style={{ marginLeft: '1.5em' }}>
    <li><code>get_config()</code> - Trả về config với <code>thread_id</code></li>
    <li><code>create_new_thread()</code> - Tạo <code>thread_id</code> mới</li>
  </ul>
</ul>


      {/* ... Các chi tiết file chính, service layer v.v. sẽ bổ sung tiếp nếu cần ... */}
      <hr />
      {/* Agents Section */}
      <h2 id="agents">Agents</h2>
      <h3 id="ki-n-tr-c-agent">Kiến Trúc Agent</h3>
      <p>Tất cả agents kế thừa từ <code>BaseAgent</code> và implement:</p>
      <ul>
        <li><code>get_system_prompt()</code> - Prompt system cho agent</li>
        <li><code>get_tools()</code> - Danh sách tools agent có thể sử dụng</li>
        <li><code>initialize()</code> - Khởi tạo agent (load tools, etc.)</li>
      </ul>
      <h3 id="chi-ti-t-t-ng-agent">Chi Tiết Từng Agent</h3>
      <h4 id="1-base-agent-agents-base_agent-py-">1. Base Agent (<code>agents/base_agent.py</code>)</h4>
      <p><strong>Abstract Base Class</strong> cho tất cả agents.</p>
      <p><strong>Methods:</strong></p>
      <ul>
        <li><code>get_current_time_iso()</code> - Lấy current time dạng ISO (Asia/Ho_Chi_Minh)</li>
        <li><code>process_message(message)</code> - Xử lý message cơ bản (hiếm khi dùng vì có supervisor)</li>
      </ul>
      <h4 id="2-supervisor-agent-agents-supervisor_agent-py-">2. Supervisor Agent (<code>agents/supervisor_agent.py</code>)</h4>
      <p><strong>Chức năng:</strong> Agent điều phối, quyết định tool nào được sử dụng cho mỗi request.</p>
      <p><strong>Initialization:</strong></p>
      <pre>{`supervisor_agent = SupervisorAgent(model, calendar_agent, finance_agent, search_agent, note_agent)
await supervisor_agent.initialize()`}</pre>
      <p><strong>System Prompt:</strong> Định nghĩa rõ roles và tools của mỗi agent:</p>
      <ul>
        <li><strong>Finance Tools:</strong> add_expense, get_expense_history, create_spending_chart, forecast_spending, etc.</li>
        <li><strong>Search Tools:</strong> tavily_search, mock_search</li>
        <li><strong>Calendar Tools:</strong> list_upcoming_events, create_event, suggest_optimal_time, etc.</li>
        <li><strong>Note Tools:</strong> record_note, list_notes</li>
      </ul>
      <p><strong>Methods:</strong></p>
      <ul>
        <li><code>get_supervisor_model()</code> - Model với tools được bind</li>
        <li><code>get_tools()</code> - Tất cả tools từ tất cả agents</li>
        <li><code>get_system_prompt()</code> - Prompt với hướng dẫn sử dụng tools</li>
        <li><code>get_current_time_iso()</code> - Current time cho context</li>
      </ul>
      <p><strong>Tool Selection Logic:</strong></p>
      <ul>
        <li>Keywords trong message</li>
        <li>Intent detection</li>
        <li>Context từ conversation history</li>
      </ul>
      <h4 id="3-calendar-agent-agents-calendar_agent-py-">3. Calendar Agent (<code>agents/calendar_agent.py</code>)</h4>
      <p><strong>Chức năng:</strong> Quản lý Google Calendar events qua MCP.</p>
      <p><strong>Tools:</strong> Từ MCP Service:</p>
      <ul>
        <li><code>list_upcoming_events</code> - Xem upcoming events</li>
        <li><code>get_events_for_date</code> - Xem events ngày cụ thể</li>
        <li><code>search_events</code> - Tìm events theo keyword</li>
        <li><code>check_availability</code> - Kiểm tra lịch trống</li>
        <li><code>check_conflicts</code> - Kiểm tra xung đột thời gian</li>
        <li><code>create_event</code> - Tạo event mới</li>
        <li><code>create_event_with_conflict_check</code> - Tạo event với conflict check</li>
        <li><code>suggest_alternative_times</code> - Đề xuất thời gian thay thế</li>
        <li><code>resolve_conflict_by_moving_existing</code> - Dời event cũ</li>
        <li><code>resolve_conflict_by_deleting_existing</code> - Xóa event cũ</li>
        <li><code>update_event</code> - Cập nhật event</li>
        <li><code>delete_event</code> - Xóa event</li>
        <li><code>move_event</code> - Di chuyển event</li>
        <li><code>suggest_optimal_time</code> - Đề xuất thời gian tối ưu (dựa trên research)</li>
        <li><code>get_event_by_id</code> - Xem chi tiết event</li>
      </ul>
      <p><strong>Local Tools:</strong></p>
      <ul>
        <li><code>vn_parse_date</code> - Parse Vietnamese date/time expressions (e.g., "ngày mai", "thứ 6 tuần này")</li>
      </ul>
      <p><strong>Conflict Resolution Flow:</strong></p>
      <pre>{`create_event_with_conflict_check
  ↓
check_conflicts
  ↓
If conflict:
  - suggest_alternative_times
  - Hoặc: resolve_conflict_by_moving_existing
  - Hoặc: resolve_conflict_by_deleting_existing
Else:
  - create_event`}</pre>
      <h4 id="4-finance-agent-agents-finance_agent-py-">4. Finance Agent (<code>agents/finance_agent.py</code>)</h4>
      <p><strong>Chức năng:</strong> Quản lý chi tiêu và phân tích tài chính.</p>
      <p><strong>Tools:</strong></p>
      <ul>
        <li><code>add_expense</code> - Thêm 1 chi tiêu đơn lẻ</li>
        <li><code>add_multiple_expenses</code> - Thêm nhiều chi tiêu từ text (e.g., "20k ăn, 50k xăng, 60k giặt")</li>
        <li><code>get_expense_history</code> - Lấy lịch sử chi tiêu</li>
        <li><code>get_total_spending</code> - Tính tổng chi tiêu</li>
        <li><code>get_spending_timeseries</code> - Dữ liệu daily time series</li>
        <li><code>get_spending_timeseries_by_category</code> - Time series theo category</li>
        <li><code>forecast_spending</code> - Dự báo chi tiêu với Prophet</li>
        <li><code>create_spending_chart</code> - Tạo biểu đồ chi tiêu tương tác</li>
        <li><code>create_forecast_chart</code> - Tạo biểu đồ dự báo</li>
      </ul>
      <p><strong>Categories:</strong></p>
      <ul>
        <li>Food</li>
        <li>Transportation</li>
        <li>Miscellaneous</li>
      </ul>
      <p><strong>Features:</strong></p>
      <ul>
        <li>Auto-categorization dựa trên keywords</li>
        <li>Multiple expense parsing từ natural language</li>
        <li>Time series aggregation by date</li>
        <li>Prophet forecasting model</li>
        <li>Chart.js integration</li>
      </ul>
      <p><strong>Data Flow:</strong></p>
      <pre>{`User: "Thêm chi tiêu hôm nay 20k ăn sáng, 50k xăng"
  ↓
add_multiple_expenses(expenses_text="20k ăn sáng, 50k xăng")
  ↓
Parse: "20k ăn sáng" → category="Food", amount=20000
       "50k xăng" → category="Transportation", amount=50000
  ↓
PaymentHistoryService.add_expense() × 2
  ↓
Database (PaymentHistory table)`}</pre>
      <h4 id="5-search-agent-agents-search_agent-py-">5. Search Agent (<code>agents/search_agent.py</code>)</h4>
      <p><strong>Chức năng:</strong> Tìm kiếm thông tin trên web với Tavily API.</p>
      <p><strong>Tools:</strong></p>
      <ul>
        <li><code>tavily_search</code> - Search web với Tavily (production)</li>
        <li><code>mock_search</code> - Mock search (fallback)</li>
      </ul>
      <p><strong>Initialization:</strong></p>
      <ul>
        <li>Check <code>TAVILY_API_KEY</code> environment variable</li>
        <li>Nếu có: Initialize TavilyClient</li>
        <li>Nếu không: Sử dụng mock mode</li>
      </ul>
      <p><strong>Output Format:</strong></p>
      <pre>{`**Kết quả tìm kiếm cho: '{query}'**

**Tóm tắt:**
{AI summary}

**Nguồn tin:**
1. {Title}
   Nguồn: {domain}
   Link: {url}
   Nội dung: {snippet}

...`}</pre>
      <h4 id="6-note-agent-agents-note_agent-py-">6. Note Agent (<code>agents/note_agent.py</code>)</h4>
      <p><strong>Chức năng:</strong> Quản lý ghi chú với auto-categorization.</p>
      <p><strong>Tools:</strong></p>
      <ul>
        <li><code>add_note</code> - Thêm note (auto-categorize, auto-extract tags, auto-determine priority)</li>
        <li><code>get_note</code> - Lấy note theo ID</li>
        <li><code>update_note</code> - Cập nhật note</li>
        <li><code>delete_note</code> - Xóa note</li>
        <li><code>list_notes</code> - Liệt kê notes</li>
        <li><code>search_notes</code> - Tìm kiếm notes</li>
        <li><code>categorize_note</code> - Phân tích và suggest category/tags/priority</li>
      </ul>
      <p><strong>Categories (Auto-detected):</strong></p>
      <ul>
        <li>work, personal, study, finance, health, travel, shopping, ideas, reminders, general</li>
      </ul>
      <p><strong>Priority Levels:</strong></p>
      <ul>
        <li>high (urgent, deadline keywords)</li>
        <li>medium (default)</li>
        <li>low (someday, maybe keywords)</li>
      </ul>
      <p><strong>Tags:</strong> Auto-extracted từ hashtags hoặc frequent words.</p>
      <h3 id="tools-v-ch-c-n-ng">Tools và Chức Năng</h3>
      <p>Mỗi tool được định nghĩa bằng decorator <code>@tool</code> từ LangChain và có:</p>
      <ul>
        <li><strong>Name:</strong> Tên tool</li>
        <li><strong>Description:</strong> Mô tả công dụng</li>
        <li><strong>Parameters:</strong> Schema (args)</li>
        <li><strong>Implementation:</strong> Code xử lý</li>
      </ul>
      <p><strong>Tool Execution Flow:</strong></p>
      <pre>{`User Message → Supervisor Agent → Tool Selection → Tool Execution
  ↓
Tool Result → Supervisor Agent → Formatted Response → User`}</pre>
      <hr />
      {/* Frontend Section */}
      <h2 id="frontend">Frontend</h2>
      <h3 id="c-u-tr-c-th-m-c-frontend">Cấu Trúc Thư Mục Frontend</h3>
      <pre>{`frontend/
├── src/
│   ├── components/
│   │   ├── ChatApp.jsx              # Main app component
│   │   ├── AgentChat.jsx            # Agent-specific chat
│   │   ├── AgentList.jsx            # Agent selection
│   │   ├── ConversationList.jsx     # Conversation history
│   │   ├── FinanceChart.jsx         # Finance visualization
│   │   ├── AuthWrapper.jsx          # Auth wrapper
│   │   ├── Login.jsx                # Login page
│   │   └── Register.jsx             # Register page
│   ├── contexts/
│   │   └── AuthContext.jsx          # Authentication context
│   ├── utils/
│   │   ├── encryption.js            # Data encryption
│   │   └── fileManager.js           # File management
│   ├── App.jsx                      # Root component
│   ├── App.css                      # Styles
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── public/                          # Static assets
├── dist/                            # Build output
├── package.json                     # Dependencies
└── vite.config.js                   # Vite config`}</pre>
      <h3 id="components-ch-nh">Components Chính</h3>
      <ul>
        <li>ChatApp: Main component quản lý chat interface.</li>
        <li>ConversationList: Hiển thị danh sách conversations.</li>
        <li>AgentList: Chọn agent để tương tác.</li>
        <li>AgentChat: Chat với agent cụ thể.</li>
        <li>FinanceChart: Visualization tài chính (line chart, bar chart...)</li>
      </ul>
      <h3 id="state-management">State Management</h3>
      <ul>
        <li>Authentication Context: Quản lý login/logout, user profile, JWT...</li>
        <li>Local Storage: Lưu theme, preferences, recent searches.</li>
      </ul>
      <hr />
      <h2 id="quy-tr-nh-ho-t-ng">Quy Trình Hoạt Động</h2>
      <h3 id="flow-t-request-n-response">Flow Từ Request Đến Response</h3>
      <pre>{`1. User Input (Frontend)
   ↓
   User types message in ChatApp.jsx
   ↓
   Click "Send" or press Enter
   ↓
   sendMessage(message)

2. API Request (HTTP)
   ↓
   POST /api/chat
   {
     content: "Thêm chi tiêu hôm nay 50k cơm",
     thread_id: "uuid-123",
     user_id: "user@example.com",
     model_name: "gpt-4o"
   }
   ↓
   backend_api.py: chat_endpoint()

3. Multi-Agent System
   ↓
   multi_agent_system.process_message(message="Thêm chi tiêu hôm nay 50k cơm", ...)
   ↓
   LangGraph Execution: START → supervisor → tools → supervisor → END

4. Supervisor Agent Decision
   ↓
   Supervisor analyzes: "chi tiêu", "50k", "cơm"
   ↓
   Decides: Use Finance Agent tool
   ↓
   Selects: add_multiple_expenses

5. Tool Execution
   ↓
   add_multiple_expenses.invoke({ expenses_text: "50k cơm", date: "2025-01-20" })
   ↓
   Parsing: "50k cơm" → {{ amount: 50000, category: "Food" }}
   ↓
   PaymentHistoryService.add_expense(...)

6. Database Operation
   ↓
   Neon Database (PostgreSQL)
   ↓
   INSERT INTO payment_history (...)
   ↓
   Commit transaction

7. Response Generation
   ↓
   Supervisor formats response: "[Finance Agent] Đã thêm chi tiêu ..."

8. Save Messages
   ↓
   Logs message to services, per_conversation_storage, conversation_service ...

9. HTTP Response
   ↓
   ChatResponse(...)

10. Frontend Display
    ↓
    setMessages([...messages, assistantMessage])
    ↓
    React re-renders
    ↓
    User sees response
`}</pre>
      <h3 id="multi-agent-orchestration">Multi-Agent Orchestration</h3>
      <pre>{`START → supervisor → tools → supervisor → END
      ^                        |
      └────────────────────────┘`}
      </pre>
      <h3 id="data-flow">Data Flow</h3>
      <p><strong>Request Flow (User → System):</strong></p>
      <pre>{`Frontend (React)
  ↓ HTTP/WebSocket
Backend API (FastAPI)
  ↓ Python function call
Multi-Agent System
  ↓ LangGraph nodes
Supervisor Agent
  ↓ Tool selection
Specialized Agent (Calendar/Finance/Search/Note)
  ↓ Tool execution
Service Layer (MCPService/PaymentHistoryService/etc.)
  ↓ Database/API calls
External Services (Google Calendar/Tavily/Neon DB)`}
      </pre>
      <p><strong>Response Flow (System → User):</strong></p>
      <pre>{`External Services
  ↓
Service Layer
  ↓
Tool returns result
  ↓
Supervisor formats response
  ↓
LangGraph completes
  ↓
Multi-Agent System returns string
  ↓
Backend API wraps in ChatResponse
  ↓ HTTP/WebSocket
Frontend receives and displays`}
      </pre>
      <hr />
      <h2 id="s-h-th-ng">Sơ Đồ Hệ Thống</h2>
      <h3 id="system-architecture-diagram">System Architecture Diagram</h3>
      <div style={{display:'flex', justifyContent:'center', margin:'2em 0'}}>
      <pre>{`┌─────────────────────────────────────────────────────────────────────┐
│                            USER LAYER                               │
│   ┌─────────────────────────────────────────────────────────────┐  │
│   │              React Frontend (Port 5173)                     │  │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │  │
│   │  │ ChatApp  │  │ Agents   │  │ Finance  │  │Settings  │   │  │
│   │  │          │  │  List    │  │  Chart   │  │          │   │  │
│   │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │  │
│   └───────┼──────────────┼─────────────┼─────────────┼─────────┘  │
└───────────┼──────────────┼─────────────┼─────────────┼────────────┘
            │              │             │             │
            │              │             │             │
            │     ┌────────▼─────────────▼─────────────▼─────────┐
            │     │       API Layer (HTTP/WebSocket)             │
            └─────┼──────────────────────────────────────────────┤
                  └──────────────┬───────────────────────────────┘
                                 │
┌────────────────────────────────▼─────────────────────────────────┐
│                    BACKEND LAYER (Port 8000)                      │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │            FastAPI Application (backend_api.py)            │  │
│  │  ┌───────────────┐  ┌─────────────┐  ┌─────────────────┐ │  │
│  │  │ /api/chat     │  │ /api/finance│  │/api/conversations│ │  │
│  │  └───────┬───────┘  └──────┬──────┘  └────────┬────────┘ │  │
│  └──────────┼──────────────────┼──────────────────┼──────────┘  │
└─────────────┼──────────────────┼──────────────────┼─────────────┘
              │                  │                  │
       ┌──────▼──────────────────▼──────────────────▼──────┐
       │      Multi-Agent System (multi_agent_system.py)    │
       │  ┌─────────────────────────────────────────────┐  │
       │  │              Supervisor Agent                │  │
       │  │     ┌─────────────────────────────────┐    │  │
       │  │     │    Tool Router & Selector       │    │  │
       │  │     └─────────────────────────────────┘    │  │
       │  └─────┬──────────┬──────────┬──────────┬──────┘  │
       │        │          │          │          │         │
       │   ┌────▼───┐ ┌───▼────┐ ┌───▼────┐ ┌──▼────┐   │
       │   │Calendar│ │Finance │ │ Search │ │ Note  │   │
       │   │ Agent  │ │ Agent  │ │ Agent  │ │ Agent │   │
       │   └───┬────┘ └───┬────┘ └───┬────┘ └───┬───┘   │
       └───────┼───────────┼──────────┼──────────┼────────┘
               │           │          │          │
       ┌───────┼───────────┼──────────┼──────────┼────────┐
       │  ┌────▼────┐ ┌────▼────┐┌───▼────┐┌───▼────┐   │
       │  │   MCP   │ │Payment  ││ Tavily ││  Note  │   │
       │  │ Service │ │Service  ││  API   ││Service │   │
       │  └────┬────┘ └────┬────┘└────────┘└───┬────┘   │
       └───────┼────────────┼──────────────────┼─────────┘
               │            │                   │
┌──────────────▼────────────▼───────────────────▼─────────────┐
│                    DATA PERSISTENCE LAYER                    │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────────┐  │
│  │  Neon DB    │  │   Google    │  │   Tavily API      │  │
│  │ (PostgreSQL)│  │  Calendar   │  │   (Web Search)    │  │
│  │             │  │     API     │  │                   │  │
│  │-conversations│ │ -Events     │  │ -Search results   │  │
│  │-payment_hist│ │ -Calendars  │  │                   │  │
│  │-notes       │ │             │  │                   │  │
│  └─────────────┘  └─────────────┘  └───────────────────┘  │
└──────────────────────────────────────────────────────────────┘`}</pre>
      </div>
      <h3 id="agent-interaction-flow">Agent Interaction Flow</h3>
      <div style={{display:'flex', justifyContent:'center', margin:'2em 0'}}>
      <pre>{`User Request: "Thêm chi tiêu 50k cơm và kiểm tra lịch ngày mai"

                     ┌─────────────────┐
                     │  User Request   │
                     └────────┬────────┘
                              │
                              ▼
                     ┌─────────────────┐
                     │  Supervisor     │
                     │  (Analyze)      │
                     └────────┬────────┘
                              │
                ┌─────────────┴─────────────┐
                │                          │
                ▼                          ▼
      ┌─────────────────┐      ┌─────────────────┐
      │ Finance Agent   │      │ Calendar Agent  │
      │ (Chi tiêu)      │      │ (Kiểm tra lịch) │
      └────────┬────────┘      └────────┬────────┘
               │                        │
               ▼                        ▼
      ┌─────────────────┐      ┌─────────────────┐
      │ add_expense     │      │get_events_for_  │
      │                 │      │date             │
      └────────┬────────┘      └────────┬────────┘
               │                        │
               ▼                        ▼
      ┌─────────────────┐      ┌─────────────────┐
      │ Payment Service │      │   MCP Service   │
      │                 │      │                 │
      └────────┬────────┘      └────────┬────────┘
               │                        │
               ▼                        ▼
         ┌─────────┐              ┌─────────┐
         │Neon DB  │              │ Google  │
         │         │              │Calendar │
         └─────────┘              └─────────┘
               │                        │
               └───────────┬────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │Combine Results  │
                  │                 │
                  │- Expense added  │
                  │- Events found   │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │Formatted Response│
                  │                 │
                  │[Supervisor]     │
                  │Đã thêm chi tiêu │
                  │và lịch ngày mai │
                  │...              │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │    User sees    │
                  │    response     │
                  └─────────────────┘
`}</pre>
      </div>
      <hr />
      </main>
    );
  }