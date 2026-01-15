from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import Dict, Any

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root() -> Dict[str, str]:
    """根路径，返回欢迎信息"""
    return {"message": "Hello World", "status": "ok"}


@app.get("/api/test")
async def test_endpoint() -> Dict[str, Any]:
    """测试接口"""
    return {
        "status": "success",
        "message": "这是一个测试接口",
        "data": {
            "timestamp": "2026-01-15",
            "version": "1.0.0"
        }
    }


@app.get("/api/health")
async def health_check() -> Dict[str, str]:
    """健康检查接口"""
    return {"status": "healthy"}


@app.post("/api/echo")
async def echo(data: Dict[str, Any]) -> Dict[str, Any]:
    """回显接口，返回接收到的数据"""
    return {
        "status": "success",
        "received": data,
        "message": "数据已接收"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
