///|
#derive(Debug, ToJson)
pub(all) suberror AenBackendError {
  InvalidConfiguration(String)
  TransportFailure(String)
  ProtocolFailure(String)
}

///|
#derive(Debug, Eq)
pub(all) enum AenHttpMethod {
  Get
  Post
  Put
  Delete
}

///|
#derive(Eq)
pub(all) struct AenHeader {
  name : String
  value : String
}

///|
pub(all) enum AenRequestBody {
  EmptyBody
  JsonBody(Json)
  ProtobufBody(Bytes)
  ConnectBody(Bytes)
}

///|
/// Transport-neutral representation of an AgentENV control-plane or envd
/// request. `timeout_ms` is a mandatory upper bound that concrete transports
/// must enforce for the complete request or stream lifetime.
pub(all) struct AenRequest {
  verb : AenHttpMethod
  path : String
  headers : Array[AenHeader]
  body : AenRequestBody
  timeout_ms : Int32
  response_bytes : Int32
}

///|
pub(all) struct AenResponse {
  status : Int32
  body : Bytes
}

///|
#derive(Debug, Eq)
pub(all) enum AenStreamControl {
  ContinueStream
  StopStream
}

///|
pub(open) trait AenTransport {
  /// Execute one bounded HTTP request. Redirects must not be followed.
  async fn request(Self, AenRequest) -> AenResponse

  /// Stream raw response body chunks in order. The implementation must close
  /// the response immediately when `consume` returns `StopStream` and must
  /// enforce `request.timeout_ms` across the whole stream.
  async fn stream(Self, AenRequest, consume~ : (Bytes) -> AenStreamControl) -> Unit
}

///|
#derive(Debug, Eq)
pub(all) enum AenLifecycleState {
  Created
  Running
  Paused
  Stopped
  Refused
}

///|
#derive(Debug)
pub(all) struct AenArtifactResult {
  artifact_id : String?
  receipt : @sandbox.SandboxReceipt
}

///|
#derive(Debug)
pub(all) struct AenForkResult {
  sandbox_ids : Array[String]
  receipt : @sandbox.SandboxReceipt
}

///|
/// Immutable workspace-drive lease returned by the trusted companion
/// provisioner. The image reference is content-addressed and the receipt MAC
/// binds it to the exact executor-owned workspace, run, and profile.
#derive(Debug, Eq, ToJson, FromJson)
pub(all) struct AenWorkspaceLease {
  protocol_version : Int32
  lease_id : String
  run_id : String
  workspace_id : String
  profile_digest : String
  workspace_digest : String
  image_ref : String
  entry_count : Int32
  total_bytes : Int64
  staging_cleanup_verified : Bool
  receipt_key_id : String
  receipt_mac : String
}

///|
#derive(Debug, Eq)
pub(all) enum AenExecEvent {
  ProcessStarted(Int32)
  Stdout(Bytes)
  Stderr(Bytes)
  ProcessExited(Int32, String)
  ConnectEnded(String?)
}

///|
pub extend AenBackendError with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenBackendError with ToJson::{to_json}

///|
pub extend AenHttpMethod with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenHttpMethod with Eq::{not_equal, equal}

///|
pub extend AenHeader with Eq::{not_equal, equal}

///|
pub extend AenStreamControl with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenStreamControl with Eq::{not_equal, equal}

///|
pub extend AenLifecycleState with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenLifecycleState with Eq::{not_equal, equal}

///|
pub extend AenArtifactResult with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenForkResult with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenWorkspaceLease with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenWorkspaceLease with Eq::{not_equal, equal}

///|
pub extend AenWorkspaceLease with ToJson::{to_json}

///|
pub extend AenWorkspaceLease with @moonbitlang/core/json.FromJson::{from_json}

///|
pub extend AenExecEvent with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend AenExecEvent with Eq::{not_equal, equal}
