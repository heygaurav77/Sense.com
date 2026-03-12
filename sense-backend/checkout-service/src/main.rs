use axum::{
    routing::post,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;
use tower_http::cors::CorsLayer;

#[derive(Debug, Deserialize)]
struct CreateOrderRequest {
    customer_email: String,
    items: Vec<OrderItem>,
    region: String,
    is_rush: bool,
}

#[derive(Debug, Deserialize)]
struct OrderItem {
    product_id: String,
    quantity: i32,
}

#[derive(Debug, Serialize)]
struct OrderResponse {
    order_id: String,
    status: String,
    message: String,
}

async fn create_order(Json(payload): Json<CreateOrderRequest>) -> Json<OrderResponse> {
    println!("Received order request for region: {} (Rush: {})", payload.region, payload.is_rush);
    
    let message = if payload.is_rush {
        "SENSE RUSH activated. Syncing with shadowfax/dunzo logistics branch...".to_string()
    } else {
        "Standard order received.".to_string()
    };
    
    Json(OrderResponse {
        order_id: format!("SENSE-ORD-{}", uuid::Uuid::new_v4()),
        status: "pending_payment".to_string(),
        message,
    })
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/api/v1/checkout/create-order", post(create_order))
        .layer(CorsLayer::permissive());

    let addr = SocketAddr::from(([127, 0, 0, 1], 8080));
    println!("SENSE Checkout Service (Rust) listening on {}", addr);
    axum::Server::bind(&addr)
        .serve(app.into_make_service())
        .await
        .unwrap();
}
