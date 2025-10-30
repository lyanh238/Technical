import { useEffect } from "react";

export function Sidebar() {
  useEffect(() => {
    // Tô đậm mục lục khi cuộn đến section
    const tocLinks = document.querySelectorAll('#sidebar a');
    const sections = Array.from(document.querySelectorAll('main h2, main h3, main h1'));
    function onScroll() {
      let y = window.scrollY || document.documentElement.scrollTop;
      let offsets = sections.map(s => s.offsetTop);
      let idx = offsets.findIndex((o, i) => y+80 < (offsets[i+1] || 1e8));
      tocLinks.forEach(link => link.classList.remove('active'));
      if (idx >= 0) tocLinks[idx].classList.add('active');
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside id="sidebar">
      <nav>
        <h2>Mục Lục</h2>
        <ol>
          <li><a href="#t-ng-quan">Tổng Quan</a></li>
          <li><a href="#ki-n-tr-c-h-th-ng">Kiến Trúc Hệ Thống</a></li>
          <li>
            <a href="#backend">Backend</a>
            <ul>
              <li><a href="#c-u-tr-c-th-m-c-backend">Cấu Trúc Thư Mục</a></li>
              <li><a href="#c-c-file-ch-nh-backend">Các File Chính</a></li>
              <li>
                <a href="#services-backend-">Services</a>
                <ul>
                  <li><a href="#1-backend_api-py-main-fastapi-application">Main FastAPI Application</a></li>
                  <li><a href="#2-backend_api-py-main-fastapi-application">Multi-Agent Orchestrator</a></li>
                  <li><a href="#state-manager">State Manager</a></li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <a href="#agents">Agents</a>
            <ul>
              <li><a href="#ki-n-tr-c-agent">Kiến Trúc Agent</a></li>
              <li>
                <a href="#chi-ti-t-t-ng-agent">Chi Tiết Từng Agent</a>
                <ul>
                  <li><a href="#1-base-agent-agents-base_agent-py-">Base Agent</a></li>
                  <li><a href="#2-supervisor-agent-agents-supervisor_agent-py-">Supervisor Agent</a></li>
                  <li><a href="#3-calendar-agent-agents-calendar_agent-py-">Calendar Agent</a></li>
                  <li><a href="#4-finance-agent-agents-finance_agent-py-">Finance Agent</a></li>
                  <li><a href="#5-search-agent-agents-search_agent-py-">Search Agent</a></li>
                  <li><a href="#6-note-agent-agents-note_agent-py-">Note Agent</a></li>
                </ul>
              </li>
              <li><a href="#tools-v-ch-c-n-ng">Tools và Chức Năng</a></li>
            </ul>
          </li>
          <li>
            <a href="#frontend">Frontend</a>
            <ul>
              <li><a href="#c-u-tr-c-th-m-c-frontend">Cấu Trúc Thư Mục</a></li>
              <li><a href="#components-ch-nh">Components Chính</a></li>
              <li><a href="#state-management">State Management</a></li>
            </ul>
          </li>
          <li>
            <a href="#quy-tr-nh-ho-t-ng">Quy Trình Hoạt Động</a>
            <ul>
              <li><a href="#flow-t-request-n-response">Flow Từ Request Đến Response</a></li>
              <li><a href="#multi-agent-orchestration">Multi-Agent Orchestration</a></li>
              <li><a href="#data-flow">Data Flow</a></li>
            </ul>
          </li>
          <li>
            <a href="#s-h-th-ng">Sơ Đồ Hệ Thống</a>
            <ul>
              <li><a href="#system-architecture-diagram">System Architecture Diagram</a></li>
              <li><a href="#agent-interaction-flow">Agent Interaction Flow</a></li>
            </ul>
          </li>
          <li><a href="#t-ng-k-t">Tổng Kết</a></li>
        </ol>
      </nav>
    </aside>
  );
}