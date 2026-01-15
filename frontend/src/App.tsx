import { useState } from 'react'
import './App.css'

interface TestResponse {
  status: string
  message: string
  data: {
    timestamp: string
    version: string
  }
}

function App() {
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<TestResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleTestRequest = async () => {
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch('/api/test')
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      const data = await res.json()
      setResponse(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '请求失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <h1>API 测试工具</h1>
      
      <div className="card">
        <h2>测试接口</h2>
        <p className="endpoint">GET /api/test</p>
        
        <button 
          onClick={handleTestRequest} 
          disabled={loading}
          className="test-button"
        >
          {loading ? '请求中...' : '发送测试请求'}
        </button>

        {error && (
          <div className="error-box">
            <h3>❌ 错误</h3>
            <p>{error}</p>
          </div>
        )}

        {response && (
          <div className="response-box">
            <h3>✅ 响应成功</h3>
            <div className="response-content">
              <div className="response-item">
                <strong>状态:</strong> {response.status}
              </div>
              <div className="response-item">
                <strong>消息:</strong> {response.message}
              </div>
              <div className="response-item">
                <strong>时间戳:</strong> {response.data.timestamp}
              </div>
              <div className="response-item">
                <strong>版本:</strong> {response.data.version}
              </div>
            </div>
            <details className="json-details">
              <summary>查看 JSON</summary>
              <pre>{JSON.stringify(response, null, 2)}</pre>
            </details>
          </div>
        )}
      </div>
    </div>
  )
}

export default App