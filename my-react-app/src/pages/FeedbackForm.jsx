function FeedbackForm() {
  return (
    <div className="container">
      <h2>Feedback Form</h2>

      <label>Course Rating</label>
      <select>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>

      <textarea placeholder="Comments" />
      <button>Submit Feedback</button>
    </div>
  );
}

export default FeedbackForm;
