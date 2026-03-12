use axum::{
    routing::post,
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;
use tower_http::cors::CorsLayer;

#[derive(Debug, Deserialize)]
struct PaymentIntentRequest {
    order_id: String,
    amount: f64,
    currency: String,
}

#[derive(Debug, Serialize)]
struct PaymentResponse {
    client_secret: String,
    status: String,
}

async fn create_stripe_intent(Json(payload): Json<PaymentIntentRequest>) -> Json<PaymentResponse> {
    println!("Creating Stripe Intent for order: {}", payload.order_id);
    Json(PaymentResponse {
        client_secret: format!("pi_sense_{}", uuid::Uuid::new_v4()),
        status: "requires_payment_method".to_string(),
    })
}

async fn create_razorpay_order(Json(payload): Json<PaymentIntentRequest>) -> Json<PaymentResponse> {
    println!("Creating Razorpay Order for order: {}", payload.order_id);
    Json(PaymentResponse {
        client_secret: format!("rzp_sense_{}", uuid::Uuid::new_v4()),
        status: "created".to_string(),
    })
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/api/v1/payments/stripe-intent", post(create_stripe_intent))
        .route("/api/v1/payments/razorpay-order", post(create_razorpay_order))
        .layer(CorsLayer::permissive());

    let addr = SocketAddr::from(([127, 0, 0, 1], 8081));
    println!("SENSE Payment Service (Rust) listening on {}", addr);
    axum::Server::bind(&addr)
        .serve(app.into_make_service())
        .await
        .unwrap();
}
