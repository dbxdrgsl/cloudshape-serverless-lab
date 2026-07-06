

$(function () {

  var config = new AWS.Config({
    accessKeyId: 'ASIA5MDNJ4QN2ATXZ2M2', 
    secretAccessKey: 'Ef1bpgUZj7M5sDcMURgB2usEY4yCRh1f1CHT03er', 
    region: 'eu-west-1',
    sessionToken: 'IQoJb3JpZ2luX2VjEIb//////////wEaCXVzLWVhc3QtMSJHMEUCIQDflLY7Fl+5Rmsi3glxnCBVRGqSVwK6u2SLh9zKR5AppgIgS0TBaVjYrDFiDsmkAhweV+GhNRpsdmJfF03Q8hBJb/0qoAIInv//////////ARAAGgw5MTkzNTIyMzkxMzEiDMR4wJF49Qj40ymQiyr0AbUNJMKHmXORhZdK7Aa2e7r9zR+hPG5MDdPzZGpRcJVL3YzoqqFSepVTgQkZjabEnbVCMdU0a83i6UY+7x+ieSHigQcX4CbaIFKq8786bMcGIsry4ERY6AUKeLaJvWiQv0+3eTq60de26k7oqE4mVsz3w6SmSIcHqkQux5MehUn9S2KFPQB5T5SfLld/hvffNejI/Q7NN1Jq9+nSqklfnfOw0oVCuN4IoYyNm237Z+hm3bit1xDloLjx4XbRG+RlYw1JmTGZe3LJ9sf3hPaygowT4yiBGDjS63M+zW1JcSWZmk+3x4nHG4zCcEkt5Y5wTc5iDPYwuvHxogY6nQHM1oInkO1LABUR+VLdDdtk0CdUUwsDhj4v6b8d/0+20xzZIH5fFp4FEd28tIpfkhtygoDbRmEQPNN+cZmf7lj3BH/xL8Fv02AOJmOrIuB8MvRRY+7ikRlNWJjeSoKZcguXtxP5bh3jnPSDmIjCrIKvdONmJsC+PQioFi767k4wvNXJ6AFuebw5E3qa3RR2bNRXdUTSsIvbEaqHMg+W',

  });
  
  const snsParams = {
    'Message': 'Lab 10',
    'TopicArn': 'arn:aws:sns:eu-west-1:919352239131:sns-topic'
  };

  $('.form-transformer').on('submit', function (event) {
    // act on the input value
    console.warn($('#inputText').val());

    let inputValue = $('#inputText').val();
    snsParams.Message = inputValue;

    const sns = new AWS.SNS(config);
    console.log(sns);
    const snsPromise = sns.publish(snsParams).promise();

    snsPromise
      .then((data) => {
        console.log('Success');
      })
      .catch(err => {
        console.log('Error');
        console.log(err);
      });

    const s3 = new AWS.S3(config);
    const objects = s3.getObject({
      Bucket: 'serverless-cloudshape-valentin-stamate-2023',
      Key: 'data/messages'
    }).promise();

    objects.then(data => {
      console.log('Success');
      const iii = document.getElementById('dd');
      iii.innerHTML = new TextDecoder().decode(data.Body);
      console.log(data);
    }).catch(err => {
      console.log(err);
    })

    // clear the input
    $('#inputText').val('').focus();

    // don't actually submit the form
    event.preventDefault();
    return false;
  });

});
